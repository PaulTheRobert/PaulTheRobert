import { expect, test } from '@playwright/test';
import { compare, editMatrix, evaluatePairs, prepare, scorePairs } from '../src/matching';

test('Levenshtein distance and normalization', () => {
  expect(compare('kitten', 'sitting').distance).toBe(3);
  expect(compare('Mara Ellison', 'Mara Elison').distance).toBe(1);
  expect(compare('abc', 'abc').similarity).toBe(100);
  expect(compare('', '').similarity).toBe(0);
  expect(compare('abc', '').distance).toBe(3);
  expect(editMatrix('ab', 'ac')).toEqual([[0,1,2],[1,0,1],[2,1,1]]);
  expect(prepare(' 14 LANTERN St. ', true, true)).toBe('14 lantern street');
  expect(prepare(' 14 LANTERN St. ', false, true)).toBe('14 lantern st.');
});

test('pair scoring and evaluation handle thresholds and weights', () => {
  const scored = scorePairs(60, true);
  expect(scored).toHaveLength(72);
  expect(new Set(scored.map(p => p.id)).size).toBe(72);
  expect(scored.filter(p => p.samePerson)).toHaveLength(6);
  expect(scored.find(p => p.id === 'B-101/I-201')?.score).toBe(95);
  expect(evaluatePairs(scored, 85)).toMatchObject({tp:5,fp:2,fn:1,tn:64});
  expect(evaluatePairs(scored, 100)).toMatchObject({tp:1,fp:0,fn:5,tn:66});
  expect(evaluatePairs(scored, 0)).toMatchObject({tp:6,fp:66,fn:0,tn:0});
  expect(evaluatePairs([], 85)).toMatchObject({precision:null,recall:null});
  expect(evaluatePairs(scorePairs(100, true), 85).fn).toBe(0);
});

// Hand-authored fictional entities and records. No bank or insurance customer data.
export type CustomerRecord = { id: string; name: string; address: string };
type SampleRecord = CustomerRecord & { person: string };

export const bankRecords: SampleRecord[] = [
  { id: 'B-101', person: 'p1', name: 'Mara Ellison', address: '14 Lantern Street' },
  { id: 'B-102', person: 'p2', name: 'Dorian Vale', address: '82 Paper Birch Avenue' },
  { id: 'B-103', person: 'p3', name: 'Nina Quill', address: '7 Copper Lane' },
  { id: 'B-104', person: 'p4', name: 'Nia Quill', address: '7 Copper Lane' },
  { id: 'B-105', person: 'p5', name: 'Owen Briar', address: '19 Compass Road' },
  { id: 'B-106', person: 'p6', name: 'Lena Solberg', address: '63 Juniper Court' },
  { id: 'B-107', person: 'p7', name: 'Iris Fenwick', address: '5 Meadow Drive' },
  { id: 'B-108', person: 'p8', name: 'Ellis Rowan', address: '28 Harbor View Road' },
];

export const insuranceRecords: SampleRecord[] = [
  { id: 'I-201', person: 'p1', name: 'Mara Elison', address: '14 Lantern St.' },
  { id: 'I-202', person: 'p2', name: 'Dorian Vale', address: '82 Paper Birch Ave' },
  { id: 'I-203', person: 'p3', name: 'Nina Quil', address: '7 Copper Ln' },
  { id: 'I-204', person: 'p5', name: 'Owen Briar', address: '92 Orchard Way' },
  { id: 'I-205', person: 'p6', name: 'Lena Solburg', address: '63 Juniper Ct.' },
  { id: 'I-206', person: 'p7', name: 'Iris Fenwik', address: '5 Meadow Dr' },
  { id: 'I-207', person: 'p9', name: 'Cass Alder', address: '32 Saltgrass Way' },
  { id: 'I-208', person: 'p10', name: 'Ellie Rowan', address: '28 Harbor View Rd' },
  { id: 'I-209', person: 'p11', name: 'Nico Moss', address: '11 Lantern Street' },
];

const suffixes: Record<string, string> = {
  st: 'street', ave: 'avenue', ln: 'lane', rd: 'road', ct: 'court', dr: 'drive', blvd: 'boulevard',
};

export function prepare(value: string, standardize: boolean, address = false) {
  const basic = value.toLowerCase().trim();
  if (!standardize) return basic;
  const clean = basic.normalize('NFD').replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' ');
  if (!address) return clean;
  const tokens = clean.split(' ');
  const last = tokens.length - 1;
  tokens[last] = suffixes[tokens[last]] ?? tokens[last];
  return tokens.join(' ');
}

// Standard Levenshtein dynamic programming: insertion, deletion, substitution cost 1.
export function editMatrix(a: string, b: string) {
  const left = Array.from(a), right = Array.from(b);
  const matrix = Array.from({ length: left.length + 1 }, (_, i) =>
    Array.from({ length: right.length + 1 }, (_, j) => i === 0 ? j : j === 0 ? i : 0));
  for (let i = 1; i <= left.length; i++) {
    for (let j = 1; j <= right.length; j++) {
      matrix[i][j] = Math.min(matrix[i - 1][j] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j - 1] + (left[i - 1] === right[j - 1] ? 0 : 1));
    }
  }
  return matrix;
}

export function compare(a: string, b: string) {
  const matrix = editMatrix(a, b);
  const distance = matrix[matrix.length - 1][matrix[0].length - 1];
  const length = Math.max(Array.from(a).length, Array.from(b).length);
  // Empty fields contain no evidence, even when both are empty.
  return { a, b, distance, similarity: length ? 100 * (1 - distance / length) : 0 };
}

export type MatchPair = {
  id: string; bank: CustomerRecord; insurance: CustomerRecord;
  name: ReturnType<typeof compare>; address: ReturnType<typeof compare>;
  score: number; samePerson: boolean;
};

export function scorePairs(nameWeight: number, standardize: boolean): MatchPair[] {
  return insuranceRecords.flatMap(insurance => bankRecords.map(bank => {
    const name = compare(prepare(bank.name, standardize), prepare(insurance.name, standardize));
    const address = compare(prepare(bank.address, standardize, true), prepare(insurance.address, standardize, true));
    const score = name.similarity * nameWeight / 100 + address.similarity * (100 - nameWeight) / 100;
    return { id: bank.id + '/' + insurance.id, bank, insurance, name, address, score: Math.round(score * 10) / 10, samePerson: bank.person === insurance.person };
  })).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
}

export function pairOutcome(pair: MatchPair, threshold: number) {
  if (pair.score >= threshold) return pair.samePerson ? 'True positive' : 'False positive';
  return pair.samePerson ? 'False negative' : 'True negative';
}

export function evaluatePairs(pairs: MatchPair[], threshold: number) {
  const tp = pairs.filter(p => p.samePerson && p.score >= threshold).length;
  const fp = pairs.filter(p => !p.samePerson && p.score >= threshold).length;
  const fn = pairs.filter(p => p.samePerson && p.score < threshold).length;
  const tn = pairs.length - tp - fp - fn;
  return { tp, fp, fn, tn, precision: tp + fp ? tp / (tp + fp) : null, recall: tp + fn ? tp / (tp + fn) : null };
}

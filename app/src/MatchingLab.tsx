import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { bankRecords, insuranceRecords, editMatrix, evaluatePairs, pairOutcome, scorePairs } from './matching';
import type { MatchPair } from './matching';

type View = 'Top per policy' | 'Above threshold' | 'All pairs';
const initial = { threshold: 85, weight: 60, standardize: true };
const percent = (value: number) => value.toFixed(1) + '%';
const ratio = (value: number | null) => value === null ? '—' : Math.round(value * 100) + '%';

function outcomeClass(pair: MatchPair, threshold: number) {
  const outcome = pairOutcome(pair, threshold);
  return outcome === 'True positive' ? 'match-good' : outcome === 'False positive' || outcome === 'False negative' ? 'match-warn' : 'match-neutral';
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  return <div className="match-gauge"><div><span>{label}</span><strong>{percent(value)}</strong></div><div className="match-track"><i style={{width: value + '%'}} /></div></div>;
}

function DistanceMatrix({ pair }: { pair: MatchPair }) {
  const { a, b, distance } = pair.name;
  const matrix = useMemo(() => editMatrix(a, b), [a,b]);
  return <details className="data-details match-matrix-details">
    <summary>Inspect the name edit-distance matrix</summary>
    <p>Each cell is the minimum number of edits needed to transform the prefix at its left into the prefix above it. The highlighted bottom-right cell gives the final distance: {distance}.</p>
    <div className="table-container match-matrix-wrap"><table className="match-matrix" aria-label="Levenshtein name distance matrix">
      <thead><tr><th scope="col">↘</th><th scope="col">∅</th>{Array.from(b).map((c,i) => <th scope="col" key={i}>{c === ' ' ? '␣' : c}</th>)}</tr></thead>
      <tbody>{matrix.map((row, i) => <tr key={i}><th scope="row">{i === 0 ? '∅' : Array.from(a)[i-1] === ' ' ? '␣' : Array.from(a)[i-1]}</th>{row.map((n,j) => <td key={j} className={i === matrix.length - 1 && j === row.length - 1 ? 'matrix-final' : ''}>{n}</td>)}</tr>)}</tbody>
    </table></div>
  </details>;
}

function PairInspector({ pair, weight, threshold }: { pair: MatchPair; weight: number; threshold: number }) {
  return <section className="match-inspector" aria-label="Selected candidate pair">
    <div className="match-inspector-head"><div><p className="eyebrow">Inspect a candidate</p><h3>{pair.bank.id} × {pair.insurance.id}</h3></div><span className={'match-status ' + outcomeClass(pair, threshold)}>{pairOutcome(pair, threshold)}</span></div>
    <div className="match-records">
      <div><span className="card-category">Banking record</span><strong>{pair.bank.name}</strong><p>{pair.bank.address}</p></div>
      <div><span className="card-category">Auto insurance record</span><strong>{pair.insurance.name}</strong><p>{pair.insurance.address}</p></div>
    </div>
    <div className="match-score-line"><div><span>Combined similarity</span><strong>{percent(pair.score)}</strong></div><div><span>Decision at {threshold}%</span><strong>{pair.score >= threshold ? 'Candidate match' : 'Below threshold'}</strong></div></div>
    <ScoreBar label={'Name similarity · ' + weight + '% weight'} value={pair.name.similarity} />
    <div className="match-normalized"><span>{pair.name.a}</span><span>{pair.name.b}</span><small>{pair.name.distance} edit{pair.name.distance === 1 ? '' : 's'}</small></div>
    <ScoreBar label={'Address similarity · ' + (100 - weight) + '% weight'} value={pair.address.similarity} />
    <div className="match-normalized"><span>{pair.address.a}</span><span>{pair.address.b}</span><small>{pair.address.distance} edit{pair.address.distance === 1 ? '' : 's'}</small></div>
    <p className="match-truth"><strong>Known synthetic truth:</strong> {pair.samePerson ? 'Same fictional person.' : 'Different fictional people.'} {pair.samePerson && pair.score < threshold ? 'The rule misses this known overlap.' : !pair.samePerson && pair.score >= threshold ? 'This is a false match; similarity is not proof of identity.' : ''}</p>
    <DistanceMatrix pair={pair} />
  </section>;
}

export function MatchingLab() {
  const [threshold, setThreshold] = useState(initial.threshold);
  const [weight, setWeight] = useState(initial.weight);
  const [standardize, setStandardize] = useState(initial.standardize);
  const [view, setView] = useState<View>('Top per policy');
  const [selectedId, setSelectedId] = useState('B-101/I-201');
  const inspector = useRef<HTMLDivElement>(null);
  const pairs = useMemo(() => scorePairs(weight, standardize), [weight,standardize]);
  const stats = useMemo(() => evaluatePairs(pairs, threshold), [pairs,threshold]);
  const visible = useMemo(() => {
    if (view === 'All pairs') return pairs;
    if (view === 'Above threshold') return pairs.filter(p => p.score >= threshold);
    const seen = new Set<string>();
    return pairs.filter(pair => {
      if (seen.has(pair.insurance.id)) return false;
      seen.add(pair.insurance.id);
      return true;
    });
  }, [pairs, threshold,view]);
  const selected = pairs.find(p => p.id === selectedId) ?? pairs[0];

  function selectPair(id: string) {
    setSelectedId(id);
    if (window.matchMedia('(max-width: 1000px)').matches) inspector.current?.scrollIntoView({ block: 'start' });
  }

  function reset() {
    setThreshold(initial.threshold); setWeight(initial.weight); setStandardize(initial.standardize); setView('Top per policy'); setSelectedId('B-101/I-201');
  }

  return <div className="container page match-page">
    <Link className="back-link" to="/portfolio/fuzzy-matching">← Related case study</Link>
    <div className="page-intro"><p className="eyebrow">Data engineering · Interactive lab</p><h1>Customer matching lab.</h1><p className="intro-text">Two systems, no shared customer ID. Explore how edit distance can help find overlapping banking and auto insurance customers—and where a matching rule gets it wrong.</p></div>
    <section className="match-overview" aria-label="Synthetic data sources">
      <div className="match-source"><p className="card-category">Banking system</p><strong>{bankRecords.length}</strong><span>customer records</span></div>
      <div className="match-join"><span aria-hidden="true">⇄</span><strong>{pairs.length} candidate pairs</strong><small>All-to-all comparison</small></div>
      <div className="match-source"><p className="card-category">Auto insurance system</p><strong>{insuranceRecords.length}</strong><span>policyholder records</span></div>
    </section>
    <p className="match-disclaimer">All records and known overlaps are fictional. This is a browser-based teaching demo inspired by my 2022 SQL project, not its original data or implementation.</p>
    <section className="lab-workspace match-workspace" aria-labelledby="matching-rule">
      <div className="lab-section-head"><div><h2 id="matching-rule">Tune the matching rule</h2><p>Change the threshold and weighting to see how the candidate decisions change.</p></div><button className="filter" onClick={reset}>Reset defaults</button></div>
      <div className="match-controls">
        <label><span>Similarity threshold <strong>{threshold}%</strong></span><input type="range" min="0" max="100" step="1" value={threshold} onChange={e => setThreshold(Number(e.target.value))} aria-label="Similarity threshold" /><span className="range-endpoints"><small>More permissive</small><small>More strict</small></span></label>
        <label><span>Name weight <strong>{weight}%</strong></span><input type="range" min="0" max="100" step="5" value={weight} onChange={e => setWeight(Number(e.target.value))} aria-label="Name weight" /><span className="range-endpoints"><small>Address only</small><small>Name only</small></span></label>
        <div className="match-normalization"><label><input type="checkbox" checked={standardize} onChange={e => setStandardize(e.target.checked)} /> Standardize text</label><p>Remove punctuation and expand common street suffixes. Case and outer whitespace are always normalized.</p></div>
      </div>
      <div className="match-equation"><strong>Score</strong><span>{weight}% × name similarity + {100 - weight}% × address similarity</span><span>≥ {threshold}% → candidate match</span></div>
      <div className="match-metrics" aria-label="Evaluation metrics across all candidate pairs" aria-live="polite">
        <div><span>Candidate matches</span><strong data-testid="match-count">{stats.tp + stats.fp}</strong><small>{pairs.length} pairs evaluated</small></div>
        <div><span>True positives</span><strong data-testid="true-positives">{stats.tp}</strong><small>{stats.tp + stats.fn} known overlaps</small></div>
        <div><span>False positives</span><strong data-testid="false-positives">{stats.fp}</strong><small>Different people flagged</small></div>
        <div><span>Missed matches</span><strong data-testid="false-negatives">{stats.fn}</strong><small>Known overlaps missed</small></div>
        <div><span>Precision</span><strong>{ratio(stats.precision)}</strong><small>Correct among flagged</small></div>
        <div><span>Recall</span><strong>{ratio(stats.recall)}</strong><small>Known overlaps found</small></div>
      </div>
      <div className="match-results-layout">
        <section className="match-results" aria-labelledby="match-results-heading">
          <div className="match-results-heading"><h3 id="match-results-heading">Ranked candidate pairs</h3><p>{visible.length} shown · {pairs.length} evaluated</p></div>
          <div className="filters match-filters" role="group" aria-label="Candidate view">{(['Top per policy', 'Above threshold', 'All pairs'] as const).map(v => <button className={view === v ? 'filter active' : 'filter'} key={v} onClick={() => setView(v)} aria-pressed={v === view}>{v}</button>)}</div>
          <p className="match-table-note">{view === 'Top per policy' ? 'The highest-scoring bank record for each policyholder, even below threshold. Ties use record ID.' : view === 'Above threshold' ? 'All pairs meeting the current threshold; multiple candidates per policy may appear.' : 'Every possible pair, ordered by score.'} Select a pair to inspect it.</p>
          <div className="table-container match-table-scroll"><table className="match-table"><thead><tr><th scope="col">Bank / policyholder</th><th scope="col">Score</th><th scope="col">Evaluation</th></tr></thead><tbody>{visible.map(p => <tr key={p.id} className={selected.id === p.id ? 'selected-pair' : ''}><td><button className="match-pair-button" onClick={() => selectPair(p.id)} aria-pressed={selected.id === p.id} aria-label={'Inspect ' + p.id}><strong>{p.bank.name}</strong><span>{p.insurance.name}</span><small>{p.bank.id} / {p.insurance.id}</small></button></td><td><strong>{percent(p.score)}</strong></td><td><span className={'match-status ' + outcomeClass(p, threshold)}>{pairOutcome(p, threshold)}</span></td></tr>)}</tbody></table>{visible.length === 0 && <p className="match-empty">No pairs meet this threshold. Lower it or choose All pairs.</p>}</div>
        </section>
        <div className="match-inspector-anchor" ref={inspector}>{!visible.some(p => p.id === selected.id) && <p className="match-table-note">The inspected pair is outside the current table view.</p>}<PairInspector pair={selected} weight={weight} threshold={threshold} /></div>
      </div>
      <p className="match-footnote">Metrics evaluate all {pairs.length} pairs, not just the displayed rows. A candidate match is a suggestion, not a verified identity; one-to-one assignment and manual review are intentionally outside this example.</p>
    </section>
    <section className="match-explainer">
      <article className="side-panel"><h2>How the algorithm works</h2><p>Levenshtein distance counts the minimum insertions, deletions and substitutions between two strings. Similarity = 100 × (1 − distance / length of the longer string). We compute that separately for name and address, then form the weighted score (rounded to one decimal place before the threshold test).</p><p>For example, “Mara Ellison” and “Mara Elison” differ by one deletion. Standardizing abbreviations can eliminate differences that are merely formatting.</p></article>
      <article className="side-panel"><h2>Try these experiments</h2><ul><li>Raise the threshold to 100%. Which known matches disappear?</li><li>Lower the threshold: observe false positives from similar names and shared addresses.</li><li>Try name-only scoring to recover a customer who moved, or address-only scoring to see ambiguity in shared households.</li><li>Turn off standardization to see how suffixes like “St.” and “Street” affect the results.</li></ul></article>
    </section>
    <details className="data-details match-source-details"><summary>View all fictional source records</summary><div className="match-source-tables">{[{label:'Banking records', data:bankRecords}, {label:'Auto insurance records',data:insuranceRecords}].map(source => <section key={source.label}><h3>{source.label}</h3><div className="table-container"><table><thead><tr><th>ID</th><th>Name</th><th>Address</th><th>Truth ID</th></tr></thead><tbody>{source.data.map(r => <tr key={r.id}><td>{r.id}</td><td>{r.name}</td><td>{r.address}</td><td>{r.person}</td></tr>)}</tbody></table></div></section>)}</div><p>Truth IDs exist only for evaluating this manufactured dataset; the matching rule never reads them.</p></details>
  </div>;
}

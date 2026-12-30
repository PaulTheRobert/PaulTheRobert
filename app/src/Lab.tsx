import { useEffect, useMemo, useState } from 'react';

type PitchType = 'Four-seam' | 'Slider' | 'Changeup';
type Pitch = { id: number; type: PitchType; x: number; y: number; speed: number; result: string; strike: boolean };

// Illustrative, hand-authored demo data. No live MLB data or team/player records.
const pitches: Pitch[] = [
  {id:1,type:'Four-seam',x:-.48,y:3.38,speed:95.1,result:'Called strike',strike:true},
  {id:2,type:'Slider',x:.71,y:2.07,speed:84.4,result:'Swinging strike',strike:true},
  {id:3,type:'Four-seam',x:.12,y:3.01,speed:94.8,result:'Foul',strike:true},
  {id:4,type:'Changeup',x:-1.02,y:1.64,speed:86.3,result:'Ball',strike:false},
  {id:5,type:'Four-seam',x:.45,y:3.72,speed:96.0,result:'Ball',strike:false},
  {id:6,type:'Slider',x:1.16,y:1.42,speed:83.5,result:'Ball',strike:false},
  {id:7,type:'Changeup',x:-.22,y:2.31,speed:85.9,result:'Swinging strike',strike:true},
  {id:8,type:'Four-seam',x:-.59,y:2.67,speed:95.3,result:'Called strike',strike:true},
  {id:9,type:'Slider',x:.58,y:1.77,speed:85.2,result:'Foul',strike:true},
  {id:10,type:'Four-seam',x:-1.31,y:3.12,speed:93.9,result:'Ball',strike:false},
  {id:11,type:'Changeup',x:.07,y:1.44,speed:86.1,result:'Ball',strike:false},
  {id:12,type:'Slider',x:.28,y:2.52,speed:84.8,result:'Called strike',strike:true},
  {id:13,type:'Four-seam',x:.78,y:2.98,speed:95.6,result:'Called strike',strike:true},
  {id:14,type:'Changeup',x:-.57,y:2.02,speed:86.7,result:'Foul',strike:true},
  {id:15,type:'Slider',x:1.27,y:2.48,speed:83.9,result:'Ball',strike:false},
  {id:16,type:'Four-seam',x:-.25,y:3.57,speed:96.2,result:'Swinging strike',strike:true},
];
const types: PitchType[] = ['Four-seam', 'Slider', 'Changeup'];
const colors: Record<PitchType,string> = {'Four-seam':'#476f58','Slider':'#b5753f','Changeup':'#587e9a'};
const xPos = (x: number) => ((x + 1.6) / 3.2) * 100;
const yPos = (y: number) => ((4.2 - y) / 3.3) * 100;

export function BaseballLab() {
  const [type, setType] = useState<PitchType | 'All'>('All');
  const [selected, setSelected] = useState<number | null>(null);
  const filtered = useMemo(() => pitches.filter(p => type === 'All' || p.type === type), [type]);
  const active = filtered.find(p => p.id === selected) ?? filtered[0];
  const strikeRate = filtered.length ? Math.round(filtered.filter(p => p.strike).length / filtered.length * 100) : 0;
  const speed = (filtered.reduce((sum, p) => sum + p.speed, 0) / filtered.length).toFixed(1);
  const mix = types.map(t => ({ type: t, count: filtered.filter(p => p.type === t).length }));
  useEffect(() => setSelected(null), [type]);

  return <div className="container page">
    <div className="page-intro"><p className="eyebrow">MLB Lab</p><h1>Baseball as a data problem.</h1><p className="intro-text">Exploring baseball through pitch-level events, game data and the pipelines that make them usable.</p></div>
    <section className="lab-workspace" aria-labelledby="lab-demo">
      <div className="lab-section-head"><div><p className="eyebrow">Interactive demo</p><h2 id="lab-demo">Pitch location explorer</h2><p>Filter pitch types and select a pitch to inspect its details.</p></div><span className="demo-label">Illustrative data</span></div>
      <div className="filters" role="group" aria-label="Pitch type filter">{(['All', ...types] as const).map(t => <button key={t} className={type === t ? 'filter active' : 'filter'} onClick={() => setType(t)} aria-pressed={type === t}>{t}</button>)}</div>
      <div className="metrics"><div><span>Pitches</span><strong>{filtered.length}</strong></div><div><span>Strike results</span><strong>{strikeRate}%</strong></div><div><span>Avg. velocity</span><strong>{speed}<small> mph</small></strong></div></div>
      <div className="lab-grid">
        <div className="plot-panel">
          <div className="plot-header"><strong>Plate location</strong><span>Catcher's view · feet</span></div>
          <div className="plot-frame">
            <div className="axis-y" aria-hidden="true">{[4,3,2,1].map(y => <span key={y} style={{top:yPos(y)+'%'}}>{y}</span>)}</div>
            <div className="pitch-plot" aria-label="Interactive plot of plate crossing locations">
              <div className="zone" style={{left:xPos(-.83)+'%',top:yPos(3.5)+'%',width:(xPos(.83)-xPos(-.83))+'%',height:(yPos(1.5)-yPos(3.5))+'%'}} aria-hidden="true"><span/><span/><span/><span/></div>
              <div className="plate-mark" aria-hidden="true"></div>
              {filtered.map(p => <button className={'pitch-point' + (active?.id === p.id ? ' selected' : '')} key={p.id} style={{left:xPos(p.x)+'%',top:yPos(p.y)+'%',background:colors[p.type]}} onClick={() => setSelected(p.id)} aria-pressed={active?.id === p.id} aria-label={`Pitch ${p.id}, ${p.type}, ${p.speed} mph, ${p.result}`} title={`${p.type} · ${p.speed} mph · ${p.result}`}></button>)}
            </div>
          </div>
          <div className="axis-x" aria-hidden="true">{[-1.5,0,1.5].map(x => <span key={x} style={{left:xPos(x)+'%'}}>{x}</span>)}</div>
          <div className="plot-legend">{types.map(t => <span key={t}><i style={{background:colors[t]}}/>{t}</span>)}</div>
          <p className="plot-note">Illustrative strike-zone dimensions are fixed for this demo; actual MLB zones vary by batter.</p>
        </div>
        <div className="pitch-details">
          <div className="pitch-summary"><span className="card-category">Selected pitch {active.id.toString().padStart(2,'0')}</span><h3>{active.type}</h3><div className="pitch-speed">{active.speed.toFixed(1)} <small>mph</small></div><p>{active.result}</p><dl><div><dt>Horizontal</dt><dd>{active.x.toFixed(2)} ft</dd></div><div><dt>Height</dt><dd>{active.y.toFixed(2)} ft</dd></div></dl></div>
          <div className="mix"><h3>Pitch mix</h3>{mix.map(m => <div className="mix-row" key={m.type}><div><span>{m.type}</span><strong>{m.count}</strong></div><div className="mix-track"><i style={{width:(m.count/filtered.length*100)+'%',background:colors[m.type]}}/></div></div>)}</div>
        </div>
      </div>
      <details className="data-details"><summary>View the sample pitch records</summary><div className="table-container"><table><thead><tr><th>Pitch</th><th>Type</th><th>Velocity</th><th>Horizontal</th><th>Height</th><th>Result</th></tr></thead><tbody>{filtered.map(p=><tr key={p.id}><td><button className="record-button" aria-pressed={active?.id === p.id} onClick={() => setSelected(p.id)} aria-label={'Inspect record '+p.id}>{p.id}</button></td><td>{p.type}</td><td>{p.speed.toFixed(1)} mph</td><td>{p.x.toFixed(2)} ft</td><td>{p.y.toFixed(2)} ft</td><td>{p.result}</td></tr>)}</tbody></table></div></details>
    </section>
    <aside className="note-block"><strong>Project direction</strong><p>The next step is to connect the demo to the existing MLB API ingestion and SQL data model, then add real game, team, pitcher and sequence analysis. All values in this first demo are synthetic, not observed MLB statistics.</p></aside>
  </div>;
}

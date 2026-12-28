import React from 'react';

// Signal types: add, cut, optional.
const signs = { add: '+', cut: '−', optional: '○' };
const words = { add: 'Add', cut: 'Cut', optional: 'Make optional' };

const rounds = [
  { name: '1. Score', summary: 'AI scores weekly reports', count: '3 interviews', people: 'Head of sales, outbound agency owner, startup founder', learned: [
    ['Self reports are biased', [['cut', 'Weekly reports']]],
    ['A score hides the real data', [['cut', 'AI score'], ['add', 'Real numbers']]],
    ['Managers do not trust AI', [['add', 'Sources']]],
    ['Teams want integrations', [['add', 'Connected tools']]],
    ['The Ask AI feature was liked', [['add', 'Ask']]],
  ] },
  { name: '2. Investigate', summary: 'Shows what changed and why', count: '2 interviews', people: 'Growth partnerships manager, sales team lead', learned: [
    ['The first signal is a change from normal', [['add', 'Pattern analysis']]],
    ['After a drop, listen to calls or talk to the rep', [['add', 'Call transcripts'], ['optional', 'Employee context']]],
    ['Alerts are not enough. Find the cause', [['add', 'Possible causes']]],
    ['It needs more business context', [['cut', 'Setup flow'], ['add', 'Connected tools']]],
  ] },
];

function Learned({ learned }) {
  return <div className="zevian-map-learned">
    <p>What I learned</p>
    <ul>{learned.map(([finding, signals]) => <li key={finding}>
      <span>{finding}</span>
      <span className="zevian-signals">{signals.map(([type, feature]) => <span className={`zevian-signal is-${type}`} key={feature}>
        <span aria-hidden="true">{signs[type]}</span><span className="zevian-sr">{words[type]}: </span>{feature}
      </span>)}</span>
    </li>)}</ul>
  </div>;
}

// One round on its own, for the page of that version.
export function RoundMap({ index }) {
  return <Learned learned={rounds[index].learned}/>;
}

export function ProcessMap() {
  return <div className="zevian-map">
    <p className="zevian-map-start">Start: my own assumptions</p>
    {rounds.map(({ name, summary, count, people, learned }) => <div className="zevian-map-round" key={name}>
      <div className="zevian-map-version">
        <h3>{name}</h3><p>{summary}</p>
        <p className="zevian-map-demo"><strong>Demoed in {count}, then iterated</strong><span>{people}</span></p>
      </div>
      <Learned learned={learned}/>
    </div>)}
    <div className="zevian-map-result"><h3>3. Ask</h3><p>Designed last, from what versions 1 and 2 taught me: plain questions, real numbers, linked sources, patterns, connected tools and call records.</p></div>
  </div>;
}

// One entry per version: on, cut (stops here), skip (left out, then returned) or empty.
const features = [
  ['Weekly reports', 'Self reports are biased', ['cut', '', '']],
  ['AI score', 'Hides real data', ['cut', '', '']],
  ['Dashboard', 'Numbers were unclear', ['cut', '', '']],
  ['Setup flow', 'Connected tools replace it', ['on', 'cut', '']],
  ['Employee context', 'Optional', ['', 'optional', '']],
  ['Links to sources', 'Managers check answers', ['on', 'on', 'on']],
  ['Ask feature', 'Became the product', ['on', 'skip', 'on']],
  ['Real numbers', 'Replaced the score', ['', 'on', 'on']],
  ['Pattern analysis', 'Compares with normal', ['', 'on', 'on']],
  ['Connected tools', 'Sample connections today', ['', 'on', 'on']],
  ['Call records', 'Show what was said', ['', 'on', 'on']],
];
const states = { on: 'Included', cut: 'Included, then cut', skip: 'Left out', optional: 'Optional', '': 'Not included' };

export function FeatureLines() {
  return <div className="zevian-lines" role="table" aria-label="Features in each version">
    <div className="zevian-line is-head" role="row">
      <span role="columnheader"><span className="zevian-sr">Feature</span></span>
      {['Score', 'Investigate', 'Ask'].map(name => <span role="columnheader" key={name}>{name}</span>)}
    </div>
    {features.map(([name, why, cells]) => <div className={`zevian-line${cells.includes('cut') ? ' is-cut' : ''}`} role="row" key={name}>
      <span className="zevian-line-name" role="rowheader"><strong>{name}</strong><small>{why}</small></span>
      {cells.map((state, i) => <span role="cell" key={i}
        className={`zevian-cell is-${state || 'none'}${state && cells[i - 1] ? ' has-before' : ''}${state && cells[i + 1] ? ' has-after' : ''}${cells.includes('skip') ? ' is-dashed' : ''}`}>
        <span className="zevian-sr">{states[state]}</span>
      </span>)}
    </div>)}
  </div>;
}

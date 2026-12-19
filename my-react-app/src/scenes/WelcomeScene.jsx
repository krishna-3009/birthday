export default function WelcomeScene({ firstName, onBegin }) {
  return <section className="scene">
    <div className="lantern" aria-hidden="true"><div className="halo"/><div className="candle"/></div>
    <p className="eyebrow">20 December · A special day</p>
    <h1>Something special for you, <span className="pink">{firstName}</span>…</h1>
    <button className="primary" onClick={onBegin}>Tap to begin</button>
  </section>;
}

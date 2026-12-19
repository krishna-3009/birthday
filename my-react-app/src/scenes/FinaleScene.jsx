export default function FinaleScene({ sender, onReplay }) {
  return <section className="scene">
    <div className="heart" aria-hidden="true">♡</div>
    <p className="eyebrow">With all my love</p>
    <h2>Forever yours,</h2>
    <p className="signature">[{sender}]</p>
    <button className="primary" onClick={onReplay}>↻ Replay</button>
  </section>;
}

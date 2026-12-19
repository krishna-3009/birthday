import Gallery from '../components/Gallery.jsx';

export default function MemoriesScene({ photos, onContinue }) {
  return <section className="scene">
    <p className="eyebrow">Little moments</p>
    <h2>Our <span className="pink">memories</span></h2>
    <p className="sub">Swipe through our moments.</p>
    <Gallery photos={photos}/>
    <button className="primary" onClick={onContinue}>One more thing →</button>
  </section>;
}

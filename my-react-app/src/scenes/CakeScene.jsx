import Cake from '../components/Cake.jsx';

export default function CakeScene({ firstName, phase, onCut }) {
  return <section className="scene">
    <p className="eyebrow">Make a wish</p>
    <h2>A cake for <span className="pink">{firstName}</span></h2>
    <Cake phase={phase}/>
    <button className="primary" disabled={phase !== 'ready'} onClick={onCut}>
      {phase === 'ready' ? 'Cut the cake' : 'Celebrating…'}
    </button>
  </section>;
}

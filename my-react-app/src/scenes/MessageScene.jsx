import TypeMessage from '../components/TypeMessage.jsx';

export default function MessageScene({ firstName, message, onContinue }) {
  return <section className="scene">
    <p className="eyebrow">For you, always</p>
    <h2>Happy Birthday, <span className="pink">{firstName}</span> 🤍</h2>
    <TypeMessage message={message}/>
    <button className="primary" onClick={onContinue}>Our memories →</button>
  </section>;
}

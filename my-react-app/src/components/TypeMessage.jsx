import { useEffect, useState } from 'react';
import { reducedMotion } from '../utils/motion.js';

const emphasizedPhrase = 'I love you endlessly, meri teddy bear.';

export default function TypeMessage({ message }) {
  const [text, setText] = useState('');
  useEffect(() => {
    if (reducedMotion()) { setText(message); return; }
    const characters = Array.from(message);
    let frame, start;
    function tick(time) {
      if (start === undefined) start = time;
      const count = Math.min(characters.length, Math.floor((time - start) / 5));
      setText(characters.slice(0, count).join(''));
      if (count < characters.length) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [message]);
  const phraseStart = text.indexOf(emphasizedPhrase);
  const content = phraseStart < 0 ? text : <>
    {text.slice(0, phraseStart)}
    <strong className="messageEmphasis">{emphasizedPhrase}</strong>
    {text.slice(phraseStart + emphasizedPhrase.length)}
  </>;
  return <p className="message">{content}</p>;
}

export default function Cake({ phase }) {
  const isCutting = phase === 'cutting';
  const isSeparated = phase === 'separated';

  return <div className={`cakeStage ${isCutting ? 'cutting' : ''} ${isSeparated ? 'separated' : ''}`}>
    <model-viewer
      className="cakeModel"
      src="/models/strawberry-cake.glb"
      alt="A detailed 3D strawberry birthday cake"
      camera-controls
      disable-zoom
      interaction-prompt="none"
      camera-orbit="18deg 86deg 125%"
      shadow-intensity="1.1"
      exposure="1.15"
    />
    <svg className="cakeKnife" viewBox="0 0 540 400" aria-hidden="true">
      <defs>
        <linearGradient id="knifeSteel" x1="0" x2="1">
          <stop stopColor="#aeb4c4"/><stop offset=".45" stopColor="#fff8ec"/><stop offset="1" stopColor="#aeb4c4"/>
        </linearGradient>
        <linearGradient id="knifeHandle" x2="0" y2="1">
          <stop stopColor="#9b526b"/><stop offset="1" stopColor="#512b43"/>
        </linearGradient>
      </defs>
      <g className="knifeMotion">
        <path d="M278 28 L250 250 L229 247 L257 28Z" fill="url(#knifeSteel)" stroke="#fff1dc" strokeWidth="2"/>
        <path d="M254 28 L258 5 Q270 -2 284 6 L280 31Z" fill="url(#knifeHandle)" stroke="#d6a17f" strokeWidth="2"/>
        <circle cx="269" cy="9" r="2" fill="#e5c79d"/>
      </g>
      <path className="cutSeam" d="M218 105 L326 280" fill="none" stroke="#fff0dc" strokeWidth="5" strokeLinecap="round"/>
      <path className="cutSeamGlow" d="M218 105 L326 280" fill="none" stroke="#e998ad" strokeWidth="11" strokeLinecap="round"/>
    </svg>
    <p className="modelCredit"><a href="https://sketchfab.com/3d-models/strawberry-cake-catclaw-0e7a34eed49448c7bf33bc96307ff54f" target="_blank" rel="noreferrer">Strawberry Cake by Catclaw</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a></p>
  </div>;
}

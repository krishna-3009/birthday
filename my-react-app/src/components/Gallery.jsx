import { useRef, useState } from 'react';

function Placeholder({ index }) {
  const skies = ['#e7a5b4','#cda5bb','#e6aca6','#c3a2bb'];
  return <svg className="photo" viewBox="0 0 240 240" aria-label="Illustrated photo placeholder" role="img">
    <defs><linearGradient id={`sky${index}`} x2="0" y2="1"><stop stopColor={skies[index % 4]}/><stop offset="1" stopColor="#f6d7b3"/></linearGradient></defs>
    <path d="M0 0h240v240H0z" fill={`url(#sky${index})`}/>
    <circle cx={85 + index * 20 % 100} cy="79" r="31" fill="#ffe4bc"/>
    <path d="M0 155 Q50 105 115 153 T240 140 V240 H0Z" fill="#b68499"/>
    <path d="M0 188 Q60 135 125 179 T240 165 V240 H0Z" fill="#88647d"/>
    <path d="M0 215 Q75 180 140 211 T240 198 V240 H0Z" fill="#69485f"/>
  </svg>;
}

export default function Gallery({ photos }) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef(null);
  function go(nextIndex) { setIndex(Math.max(0, Math.min(photos.length - 1, nextIndex))); }

  return <>
    <div className="gallery" aria-label="Photo gallery"
      onTouchStart={event => { touchStart.current = event.touches[0].clientX; }}
      onTouchEnd={event => {
        if (touchStart.current === null) return;
        const delta = event.changedTouches[0].clientX - touchStart.current;
        if (Math.abs(delta) > 40) go(index + (delta < 0 ? 1 : -1));
        touchStart.current = null;
      }}>
      {photos.map((photo, photoIndex) => {
        const offset = photoIndex - index;
        return <button key={photoIndex}
          className={`photoCard ${offset === 0 ? 'isActive' : ''} ${Math.abs(offset) > 2 ? 'isHidden' : ''}`}
          aria-label={`${photo.caption}, photo ${photoIndex + 1} of ${photos.length}`}
          aria-current={offset === 0 ? 'true' : undefined}
          data-offset={offset}
          style={{ opacity: Math.max(0, 1 - Math.abs(offset) * .17), zIndex: 10 - Math.abs(offset) }}
          onClick={() => go(photoIndex)}>
          {photo.url
            ? <><img className="photo" src={photo.url} alt={photo.caption}
              onError={event => { event.currentTarget.style.display = 'none'; event.currentTarget.nextSibling.style.display = 'block'; }}/>
              <span style={{ display: 'none' }}><Placeholder index={photoIndex}/></span></>
            : <Placeholder index={photoIndex}/>}
          <span className="caption">{photo.caption}</span>
        </button>;
      })}
    </div>
    <div className="nav">
      <button className="arrow" aria-label="Previous photo" onClick={() => go(index - 1)} disabled={index === 0}>←</button>
      <div className="galleryDots" aria-label="Choose photo">
        {photos.map((_, photoIndex) => <button key={photoIndex}
          className={`galleryDot ${photoIndex === index ? 'active' : ''}`}
          aria-label={`Show photo ${photoIndex + 1}`} aria-current={photoIndex === index ? 'true' : undefined}
          onClick={() => go(photoIndex)}/>)}
      </div>
      <button className="arrow" aria-label="Next photo" onClick={() => go(index + 1)} disabled={index === photos.length - 1}>→</button>
    </div>
  </>;
}

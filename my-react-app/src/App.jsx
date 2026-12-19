import { useEffect, useRef, useState } from 'react';
import './App.css';
import { CONFIG } from './birthdayConfig.js';
import { reducedMotion } from './utils/motion.js';
import Particles from './components/Particles.jsx';
import WelcomeScene from './scenes/WelcomeScene.jsx';
import CakeScene from './scenes/CakeScene.jsx';
import MessageScene from './scenes/MessageScene.jsx';
import MemoriesScene from './scenes/MemoriesScene.jsx';
import FinaleScene from './scenes/FinaleScene.jsx';

const firstName = CONFIG.name.trim().split(/\s+/)[0];

export default function App() {
  const [scene, setScene] = useState(0);
  const [phase, setPhase] = useState('ready');
  const [celebration, setCelebration] = useState(0);
  const [sound, setSound] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(Boolean(document.fullscreenElement));
  const timers = useRef([]), audio = useRef(null), audioContext = useRef(null), interval = useRef(null);

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => document.removeEventListener('fullscreenchange', syncFullscreen);
  }, []);

  useEffect(() => () => {
    timers.current.forEach(clearTimeout);
    clearInterval(interval.current);
    if (audioContext.current) audioContext.current.close();
  }, []);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch (error) {
      console.warn('Fullscreen is unavailable in this browser.', error);
    }
  }

  function stopSound() {
    if (audio.current) audio.current.pause();
    clearInterval(interval.current);
    interval.current = null;
    if (audioContext.current) audioContext.current.suspend().catch(() => {});
  }

  function startSound() {
    if (CONFIG.musicUrl) {
      if (!audio.current) {
        audio.current = new Audio(CONFIG.musicUrl);
        audio.current.loop = true;
        audio.current.volume = .35;
      }
      audio.current.play().catch(() => {});
      return;
    }
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioContext.current) audioContext.current = new AudioContextClass();
    const context = audioContext.current;
    context.resume().catch(() => {});
    const notes = [261.63,329.63,392,523.25,440,392,329.63,293.66];
    let noteIndex = 0;
    function playNote() {
      const time = context.currentTime, frequency = notes[noteIndex++ % notes.length];
      [1, 2].forEach((multiple, index) => {
        const oscillator = context.createOscillator(), gain = context.createGain();
        oscillator.frequency.value = frequency * multiple;
        gain.gain.setValueAtTime(.0001, time);
        gain.gain.exponentialRampToValueAtTime(index ? .012 : .045, time + .025);
        gain.gain.exponentialRampToValueAtTime(.0001, time + 1.1);
        oscillator.connect(gain); gain.connect(context.destination);
        oscillator.start(time); oscillator.stop(time + 1.15);
      });
    }
    if (!interval.current) { playNote(); interval.current = setInterval(playNote, 510); }
  }

  function cutCake() {
    if (phase !== 'ready') return;
    setPhase('cutting');
    timers.current.push(setTimeout(() => {
      setPhase('separated');
      setCelebration(count => count + 1);
      timers.current.push(setTimeout(() => setScene(2), reducedMotion() ? 100 : 1900));
    }, reducedMotion() ? 20 : 900));
  }

  function replay() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setPhase('ready');
    setScene(0);
  }

  function continueTo(nextScene) {
    setScene(nextScene);
    if (nextScene === 4) setCelebration(count => count + 1);
  }

  return <>
    <video className="background-video" autoPlay muted loop playsInline preload="auto" aria-hidden="true">
      <source src="/media/birthday-background.mp4" type="video/mp4"/>
    </video>
    <Particles celebration={celebration} final={scene === 4}/>
    <div className="shell">
      <header>
        <span className="brand">A birthday note</span>
        <div className="headerActions">
          <button className="sound" aria-pressed={isFullscreen} onClick={toggleFullscreen}>
            {isFullscreen ? '⤢ Exit fullscreen' : '⛶ Fullscreen'}
          </button>
          <button className="sound" aria-pressed={sound} onClick={() => {
            if (sound) stopSound(); else startSound();
            setSound(!sound);
          }}>♫ Sound {sound ? 'on' : 'off'}</button>
        </div>
      </header>
      <main>
        {scene === 0 && <WelcomeScene firstName={firstName} onBegin={() => setScene(1)}/>}
        {scene === 1 && <CakeScene firstName={firstName} phase={phase} onCut={cutCake}/>}
        {scene === 2 && <MessageScene firstName={firstName} message={CONFIG.message} onContinue={() => continueTo(3)}/>}
        {scene === 3 && <MemoriesScene photos={CONFIG.photos} onContinue={() => continueTo(4)}/>}
        {scene === 4 && <FinaleScene sender={CONFIG.sender} onReplay={replay}/>}
      </main>
      <footer>
        <div className="dots" aria-label={`Scene ${scene + 1} of 5`}>
          {[0, 1, 2, 3, 4].map(index => <span key={index} className={`dot ${index === scene ? 'active' : ''}`}/>) }
        </div>
      </footer>
    </div>
  </>;
}

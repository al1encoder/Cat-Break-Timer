import React, { useState, useEffect, useRef } from 'react';
import {HashRouter as Router, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import Layout from './Layout'; // <-- Make sure Layout.tsx exists in src
import './App.css';
import meditateImg from './Assets_BT/meditation.png';
import snackImg from './Assets_BT/snacking-cat.png';
import scrollImg from './Assets_BT/scrolling.png';
import sleepImg from './Assets_BT/sleepy cat.png';
import star from './Assets_BT/star.png';  
import heart from './Assets_BT/heart-nm.png';
import watch from './Assets_BT/watch.png';  
import cat_face from './Assets_BT/cat face.png';
import fish from './Assets_BT/fish.png';
import speech from './Assets_BT/speech buble.png';
import standing from './Assets_BT/standing cat.png';
import alarmSound from './Assets_BT/alarm.mp3';

const breaks = [
  { name: 'Meditate', time: 60, img: meditateImg },
  { name: 'Snack', time: 300, img: snackImg },
  { name: 'Scroll', time: 600, img: scrollImg },
  { name: 'Sleep', time: 900, img: sleepImg },
];

function HomePage() {
  const navigate = useNavigate();
  return (
    <div className="Home-page">
      <img src={star} className="star star1" alt="star" />
      <img src={star} className="star star2" alt="star" />
      <img src={star} className="star star3" alt="star" />
      <img src={heart} className="heart heart1" alt="heart" />
      <img src={heart} className="heart heart2" alt="heart" />
      <div className="break-choices-grid">
        {breaks.map((b) => (
          <div className="break-choice" key={b.name}>
            <div className="break-img-container">
              <img src={b.img} alt={b.name} className="break-img" />
            </div>
            <button className="image-button" onClick={() => navigate(`/timer/${b.time}`)}>
              {b.name}
            </button>
            <p className="break-time">
              {Math.floor(b.time / 60)}:{(b.time % 60).toString().padStart(2, '0')}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TimerPage() { 

  const { time } = useParams<{ time: string }>();
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(Number(time));
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    let timer: NodeJS.Timeout | undefined;
    if (timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      navigate('/reset');
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [timeLeft, paused, navigate]);

  const formatTime = (seconds: number): string => {
    const min = Math.floor(seconds / 60).toString().padStart(2, '0');
    const sec = (seconds % 60).toString().padStart(2, '0');
    return `${min}:${sec}`;
  };

return (
  <div className="timer-page"> 
     {/* Decorative images */}
     <img src={cat_face} className="cat-face" alt="cat face" />
     <img src={watch} className="watch" alt="watch" />
     <img src={star} className="star star1" alt="star" />
     <img src={star} className="star star2" alt="star" />
     <img src={star} className="star star3" alt="star" />
     <img src={heart} className="heart heart1" alt="heart" />
     <img src={heart} className="heart heart2" alt="heart" />
     <img src={fish} className="fish" alt="fish" />


    <h2 className="timer-title">You've got</h2>
    <div className="timer-rect">
      <div className="timer-value">{formatTime(timeLeft)}</div>
    </div>
    <p className="timer-title">remaining</p>
    <button
      className="image-button"
      onClick={() => setPaused((p) => !p)}
    >
      {paused ? 'Resume' : 'Pause'}
    </button>
  </div>
);
}

function ResetPage() {
  const navigate = useNavigate();
  const alarmRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (alarmRef.current) {
      alarmRef.current.play();
    }
  }, []);

  const handleRestart = () => {
    if (alarmRef.current) {
      alarmRef.current.pause();
      alarmRef.current.currentTime = 0;
    }
    navigate('/');
  };

  return (
    <div className="reset-page">
      <audio ref={alarmRef} src={alarmSound} loop />
      <img src={standing} className="standing" alt="standing cat" />
      <img src={speech} className="speech" alt="speech bubble" />
      <img src={star} className="star star1" alt="star" />
      <img src={star} className="star star2" alt="star" />
      <img src={star} className="star star3" alt="star" />
      <img src={heart} className="heart heart1" alt="heart" />
      <img src={heart} className="heart heart2" alt="heart" />

      <h2 className="reset-title">Time's Up!</h2>
      <p className="reset-title reset-message">Get back to work</p>
      <p className="cat-bubble">See you later &lt;3</p>
      <button className="reset-button" onClick={handleRestart}>Restart</button>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/timer/:time" element={<TimerPage />} />
          <Route path="/reset" element={<ResetPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;

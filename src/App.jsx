import React, { useState, useEffect, useRef } from "react";
import "./App.css";
const App = () => {
  const [breakLength, setBreakLength] = useState(5);
  const [sessionLength, setSessionLength] = useState(25);
  const [timerLabel, setTimerLabel] = useState("Session");
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const timerRef = useRef(null);
  const audioRef = useRef(null);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes < 10 ? "0" + minutes : minutes}:${
      seconds < 10 ? "0" + seconds : seconds
    }`;
  };

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev === 0) {
            if (audioRef.current) {
              audioRef.current.play();
            }

            if (timerLabel === "Session") {
              setTimerLabel("Break");
              return breakLength * 60;
            } else {
              setTimerLabel("Session");
              return sessionLength * 60;
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning, timerLabel, breakLength, sessionLength]);

  const handleReset = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
    setBreakLength(5);
    setSessionLength(25);
    setTimerLabel("Session");
    setTimeLeft(25 * 60);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const adjustLength = (type, amount) => {
    if (isRunning) return;
    if (type === "break") {
      const newLen = breakLength + amount;
      if (newLen > 0 && newLen <= 60) setBreakLength(newLen);
    } else {
      const newLen = sessionLength + amount;
      if (newLen > 0 && newLen <= 60) {
        setSessionLength(newLen);
        setTimeLeft(newLen * 60);
      }
    }
  };

  return (
    <div className="clock-container">
      <h1>25 + 5 Clock</h1>

      <div className="controls">
        <div className="control-group">
          <h2 id="break-label">Break Length</h2>
          <button
            id="break-decrement"
            onClick={() => adjustLength("break", -1)}
          >
            -
          </button>
          <span id="break-length">{breakLength}</span>
          <button id="break-increment" onClick={() => adjustLength("break", 1)}>
            +
          </button>
        </div>

        <div className="control-group">
          <h2 id="session-label">Session Length</h2>
          <button
            id="session-decrement"
            onClick={() => adjustLength("session", -1)}
          >
            -
          </button>
          <span id="session-length">{sessionLength}</span>
          <button
            id="session-increment"
            onClick={() => adjustLength("session", 1)}
          >
            +
          </button>
        </div>
      </div>

      <div className="timer-display">
        <h2 id="timer-label">{timerLabel}</h2>
        <div id="time-left" style={{ fontSize: "4rem" }}>
          {formatTime(timeLeft)}
        </div>
      </div>

      <div className="main-controls">
        <button id="start_stop" onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? "Pause" : "Start"}
        </button>
        <button id="reset" onClick={handleReset}>
          Reset
        </button>
      </div>

      <audio
        id="beep"
        ref={audioRef}
        src="https://raw.githubusercontent.com/freeCodeCamp/cdn/master/build/testable-projects-fcc/audio/BeepSound.wav"
      />
    </div>
  );
};

export default App;

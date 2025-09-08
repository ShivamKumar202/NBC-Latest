'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  FaFacebookF,
  FaXTwitter,
  FaInstagram,
  FaYoutube,
  FaPlay,
  FaPause,
  FaLinkedinIn
} from 'react-icons/fa6';

const baseIconStyle = {
  background: '#fff',
  borderRadius: '50%',
  width: '42px',
  height: '42px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#000',
  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
};

const containerStyle = {
  position: 'fixed',
  top: '30%',
  right: '0',
  zIndex: 1000,
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  padding: '5px',
};

const StickySocialLinks = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(error => {
            console.warn('Autoplay prevented by browser:', error);
          });
      }
    }
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(err => {
        console.warn('Play failed:', err);
      });
    }

    setIsPlaying(!isPlaying);
  };

  const playPauseButtonStyle = {
    ...baseIconStyle,
    background: isPlaying ? '#28a745' : '#fff',
    color: isPlaying ? '#fff' : '#000',
    boxShadow: isPlaying
      ? '0 0 12px 3px rgba(40, 167, 69, 0.6)'
      : baseIconStyle.boxShadow,
  };

  return (
    <div style={containerStyle}>
      <a
        href="https://www.facebook.com/officialnangalbycycle"
        target="_blank"
        rel="noopener noreferrer"
        style={baseIconStyle}
        title="Facebook"
      >
        <FaFacebookF />
      </a>
      <a
        href="https://x.com/nangalbycycle_"
        target="_blank"
        rel="noopener noreferrer"
        style={baseIconStyle}
        title="Twitter/X"
      >
        <FaXTwitter />
      </a>
      <a
        href="https://www.instagram.com/nangalbycycle"
        target="_blank"
        rel="noopener noreferrer"
        style={baseIconStyle}
        title="Instagram"
      >
        <FaInstagram />
      </a>
      <a
        href="https://www.youtube.com/@Nangalbycycle"
        target="_blank"
        rel="noopener noreferrer"
        style={baseIconStyle}
        title="YouTube"
      >
        <FaYoutube />
      </a>
      <a
        href="https://www.linkedin.com/in/nangal-by-cycle-62715737a/"
        target="_blank"
        rel="noopener noreferrer"
        style={baseIconStyle}
        title="LinkedIn"
      >
        <FaLinkedinIn />
      </a>

      <div onClick={toggleAudio} style={playPauseButtonStyle} title={isPlaying ? 'Pause Music' : 'Play Music'}>
        {isPlaying ? <FaPause /> : <FaPlay />}
      </div>

      <audio ref={audioRef} loop preload="auto">
        <source src="/images/Koshish Tan Kariye - Satinder Sartaaj.mp3" type="audio/mp3" />
        Your browser does not support the audio element.
      </audio>
    </div>
  );
};

export default StickySocialLinks;

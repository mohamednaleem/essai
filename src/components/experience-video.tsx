"use client";

import { Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { videoPosterUrl } from "@/data/project";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const videoUrl = `${basePath}/videos/essai-project.mp4`;
const audioUrl = `${basePath}/videos/essai-project-audio.ogg`;

export default function ExperienceVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);
  const [soundError, setSoundError] = useState(false);
  const [alternateAudio, setAlternateAudio] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);

  useEffect(() => {
    setAlternateAudio(!document.createElement("video").canPlayType('audio/mp4; codecs="mp4a.40.2"'));
  }, []);

  const playSound = () => {
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    audio.play().then(() => setSoundError(false)).catch((reason: unknown) => {
      if (!(reason instanceof DOMException && reason.name === "AbortError")) {
        setSoundError(true);
      }
    });
  };

  const playVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    setError(false);
    setSoundError(false);
    playSound();
    video.play().catch(() => {
      audioRef.current?.pause();
      setError(true);
    });
  };

  return (
    <section id="experience" className="experience-section section-pad" aria-labelledby="experience-title">
      <div className="experience-heading">
        <div className="section-index">
          <span className="section-index-line" />
          <span>ESSAI / In motion</span>
        </div>
        <h2 id="experience-title" className="display-heading">
          Experience <em>ESSAI.</em>
        </h2>
        <p>Discover the spaces, details and lifestyle that make ESSAI special.</p>
        <p>Preview image is illustrative.</p>
      </div>
      <div className="experience-player">
        <video
          ref={videoRef}
          className="experience-video"
          src={videoUrl}
          poster={videoPosterUrl}
          preload="none"
          playsInline
          controls={started}
          aria-label="ESSAI Apartments promotional video"
          tabIndex={started ? 0 : -1}
          onPlay={() => {
            setStarted(true);
            videoRef.current?.focus();
            playSound();
          }}
          onPause={() => audioRef.current?.pause()}
          onWaiting={() => audioRef.current?.pause()}
          onPlaying={(event) => {
            if (audioRef.current) audioRef.current.currentTime = event.currentTarget.currentTime;
            playSound();
          }}
          onSeeking={() => audioRef.current?.pause()}
          onSeeked={(event) => {
            if (audioRef.current) audioRef.current.currentTime = event.currentTarget.currentTime;
            if (!event.currentTarget.paused) playSound();
          }}
          onTimeUpdate={(event) => {
            const audio = audioRef.current;
            if (audio && Math.abs(audio.currentTime - event.currentTarget.currentTime) > 0.4) {
              audio.currentTime = event.currentTarget.currentTime;
            }
          }}
          onRateChange={(event) => {
            if (audioRef.current) audioRef.current.playbackRate = event.currentTarget.playbackRate;
          }}
          onVolumeChange={(event) => {
            const video = event.currentTarget;
            if (audioRef.current) {
              audioRef.current.volume = video.volume;
              audioRef.current.muted = video.muted;
            }
            setVolume(video.volume);
            setMuted(video.muted);
          }}
          onError={() => {
            audioRef.current?.pause();
            setError(true);
          }}
        >
          Your browser does not support video playback.
        </video>
        {!started && (
          <button className="experience-play" type="button" onClick={playVideo} aria-label="Play ESSAI promotional video">
            <span><Play size={23} fill="currentColor" aria-hidden="true" /></span>
            <strong>Play the film</strong>
          </button>
        )}
      </div>
      {alternateAudio && (
        <audio ref={audioRef} src={audioUrl} preload="none" onError={() => setSoundError(true)} />
      )}
      {alternateAudio && started && (
        <div className="experience-sound" role="group" aria-label="Video sound controls">
          <button type="button" onClick={() => {
            if (videoRef.current) videoRef.current.muted = !videoRef.current.muted;
          }} aria-label={muted ? "Unmute video" : "Mute video"}>
            {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
          </button>
          <label htmlFor="experience-volume">Sound</label>
          <input id="experience-volume" type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => {
            if (videoRef.current) {
              videoRef.current.volume = Number(event.target.value);
              videoRef.current.muted = false;
            }
          }} />
        </div>
      )}
      {soundError && (
        <p className="experience-error" role="alert">
          Sound could not be played. Try opening the video in another browser.
        </p>
      )}
      {error && (
        <p className="experience-error" role="alert">
          The video could not be played. Please try again or <a href={videoUrl}>open the video directly</a>.
        </p>
      )}
    </section>
  );
}

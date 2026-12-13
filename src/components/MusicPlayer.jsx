import { useRef, useState, useEffect } from "react";
import { FaPlay, FaPause, FaForward } from "react-icons/fa";

const playlist = [
  "/iwasneverthere.mp3",
  "/escapism.mp3",
  "/blue.mp3",
  "/YAD.mp3",
  "/stars.mp3",
];

const HINT_IDLE = "Play music while you scroll?";
const HINT_PLAYING = "Use ⏭ to change the track";

const MusicPlayer = () => {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  // True when a track change should keep playing (read in the effect below).
  const resumeRef = useRef(false);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = 0.6;
  }, []);

  // When the track changes while music is playing, start the new one.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !resumeRef.current) return;
    audio.play().catch(() => setIsPlaying(false));
  }, [trackIndex]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      // Resumes where it left off; src is not reassigned.
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  // Switch to a different random track; keepPlaying decides whether it starts right away.
  const changeTrack = (keepPlaying) => {
    if (playlist.length < 2) return;
    let next;
    do {
      next = Math.floor(Math.random() * playlist.length);
    } while (next === trackIndex);
    resumeRef.current = keepPlaying;
    setTrackIndex(next);
  };

  // Volume keys only while the play button itself has focus,
  // so the arrow keys keep scrolling the page everywhere else.
  const onButtonKeyDown = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (e.key === "ArrowUp") {
      e.preventDefault();
      audio.volume = Math.min(1, Math.round((audio.volume + 0.05) * 100) / 100);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      audio.volume = Math.max(0, Math.round((audio.volume - 0.05) * 100) / 100);
    }
  };

  const buttonStyle = {
    background: "linear-gradient(135deg, #00f0ff, #00ff80)",
    boxShadow: "0 0 15px #00f0ff, 0 0 25px #00ff80",
    color: "white",
  };
  const focusRing = "focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2">
      <p className="hidden sm:block text-xs text-gray-300 italic">
        {isPlaying ? HINT_PLAYING : HINT_IDLE}
      </p>

      <audio
        ref={audioRef}
        src={playlist[trackIndex]}
        preload="none"
        onEnded={() => changeTrack(true)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <div className="flex items-center gap-3">
        {isPlaying && (
          <button
            onClick={() => changeTrack(isPlaying)}
            className={`p-3 rounded-full shadow-lg transition transform hover:scale-110 ${focusRing}`}
            style={buttonStyle}
            aria-label="Next track"
          >
            <FaForward size={14} />
          </button>
        )}
        <button
          onClick={togglePlay}
          onKeyDown={onButtonKeyDown}
          className={`p-4 rounded-full shadow-lg transition transform hover:scale-110 ${focusRing}`}
          style={buttonStyle}
          aria-label={isPlaying ? "Pause music" : "Play music"}
        >
          {isPlaying ? <FaPause size={20} /> : <FaPlay size={20} />}
        </button>
      </div>
    </div>
  );
};

export default MusicPlayer;

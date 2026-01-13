import { useEffect, useRef, useState } from "react";
import { ArrowLeft, X } from "lucide-react";
import { useRouter } from "next/router";

export default function SimpleVideoPlayer({ 
  videoUrl, 
  onBack, 
  autoplay = false,
  isInteractive = false, // Prop to track state
  onToggleInteractive // Function to switch modes
}) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [volume, setVolume] = useState(0.8);
  const router = useRouter();

  // Fullscreen helpers
  const enterFullscreen = async () => {
    const container = videoRef.current?.parentElement;
    try {
      if (container.requestFullscreen) await container.requestFullscreen();
      else if (container.webkitRequestFullscreen)
        await container.webkitRequestFullscreen();
      else if (container.msRequestFullscreen)
        await container.msRequestFullscreen();
    } catch (err) {
      console.error("Fullscreen request failed:", err);
    }
  };

  const exitFullscreen = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    videoRef.current?.pause();
    setPlaying(false);
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        videoRef.current?.pause();
        setPlaying(false);
      }
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  // ✅ togglePlay with fullscreen
  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    const container = video.parentElement;

    try {
      // Enter fullscreen if not already
      if (!document.fullscreenElement) {
        if (container.requestFullscreen) await container.requestFullscreen();
        else if (container.webkitRequestFullscreen)
          await container.webkitRequestFullscreen();
        else if (container.msRequestFullscreen)
          await container.msRequestFullscreen();

        setTimeout(() => {
          video.play();
          setPlaying(true);
        }, 300);
      } else {
        if (playing) {
          video.pause();
          setPlaying(false);
        } else {
          video.play();
          setPlaying(true);
        }
      }
    } catch (err) {
      console.error("Fullscreen request failed:", err);
    }
  };

  const skip = (seconds) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Math.min(Math.max(0, video.currentTime + seconds), duration);
  };

  const formatTime = (t) => {
    const m = Math.floor(t / 60).toString().padStart(2, "0");
    const s = Math.floor(t % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleSpeedChange = (rate) => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = rate;
    setPlaybackRate(rate);
  };

  const handleVolumeChange = (e) => {
    const vol = parseFloat(e.target.value);
    videoRef.current.volume = vol;
    setVolume(vol);
  };

  const handleSeek = (e) => {
    const video = videoRef.current;
    if (!video) return;
    const newTime = parseFloat(e.target.value);
    video.currentTime = newTime;
    setCurrentTime(newTime);
  };

  // Time tracking
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => setCurrentTime(video.currentTime);
    const setDur = () => setDuration(video.duration);

    video.addEventListener("timeupdate", updateTime);
    video.addEventListener("loadedmetadata", setDur);

    video.addEventListener("ended", async () => {
      setPlaying(false);
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    });

    return () => {
      video.removeEventListener("timeupdate", updateTime);
      video.removeEventListener("loadedmetadata", setDur);
    };
  }, []);

  return (
    <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] bg-black flex items-center justify-center rounded-lg overflow-hidden">
      {/* Video */}
      <video
        ref={videoRef}
        src={videoUrl}
        className="w-full h-full object-contain"
        autoPlay={autoplay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={async () => {
          setDuration(videoRef.current?.duration || 0);
          if (autoplay) {
            try {
              const container = videoRef.current?.parentElement;
              if (container && !document.fullscreenElement) {
                if (container.requestFullscreen) await container.requestFullscreen();
                else if (container.webkitRequestFullscreen)
                  await container.webkitRequestFullscreen();
              }
              await videoRef.current.play();
              setPlaying(true);
            } catch (err) {
              console.warn("Autoplay or fullscreen blocked:", err);
            }
          }
        }}
      />

      {/* Top Transparent Controls */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-50 bg-transparent backdrop-blur-sm pointer-events-none">
        {/* Back Button (Left) */}
        <button
          onClick={onBack || exitFullscreen}
          className="pointer-events-auto flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 rounded-full p-2 transition-all"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

        {/* Right Side: Toggle + Close */}
        <div className="flex items-center gap-3 pointer-events-auto">
            {/* --- NEW SWITCH BUTTON --- */}
            {onToggleInteractive && (
                <div 
                    className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 cursor-pointer transition-colors hover:bg-black/60"
                    onClick={onToggleInteractive}
                >
                    <span className="text-white text-xs font-medium">Interactive</span>
                    <div className={`relative w-8 h-4 rounded-full transition-colors ${isInteractive ? 'bg-green-500' : 'bg-gray-500'}`}>
                        <div className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full transition-transform duration-200 ${isInteractive ? 'translate-x-4' : 'translate-x-0'}`} />
                    </div>
                </div>
            )}

            {/* Close Button */}
            <button
            onClick={() => router.reload()}
            className="flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 rounded-full p-2 transition-all"
            >
            <X className="w-5 h-5 text-white" />
            </button>
        </div>
      </div>

      {/* Bottom Transparent Controls */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[90%] sm:w-[80%] md:w-[70%] bg-transparent backdrop-blur-sm rounded-2xl shadow-lg p-3 sm:p-4 flex flex-col gap-3 border border-white/10">
        {/* Progress Bar */}
        <div className="flex items-center gap-3 text-white text-xs sm:text-sm">
          <span>{formatTime(currentTime)}</span>
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleSeek}
            className="flex-1 accent-indigo-500 cursor-pointer"
          />
          <span>{formatTime(duration)}</span>
        </div>

        {/* Control Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm md:text-base">
          <button
            onClick={() => skip(-5)}
            className="bg-white/10 hover:bg-white/20 text-white rounded-md px-2 sm:px-3 py-1 font-medium"
          >
            -5S
          </button>

          <button
            onClick={togglePlay}
            className="bg-indigo-600/80 hover:bg-indigo-700 text-white rounded-md px-4 py-1 font-semibold"
          >
            {playing ? "PAUSE" : "PLAY"}
          </button>

          <button
            onClick={() => skip(5)}
            className="bg-white/10 hover:bg-white/20 text-white rounded-md px-2 sm:px-3 py-1 font-medium"
          >
            +5S
          </button>

          <label className="flex items-center gap-2 text-white bg-white/10 rounded-md px-2 py-1">
            🔊
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolumeChange}
              className="w-20 sm:w-24 accent-indigo-500 cursor-pointer"
            />
          </label>

          <label className="flex items-center gap-2 text-white bg-white/10 rounded-md px-2 py-1">
            <select
              value={playbackRate}
              onChange={(e) => handleSpeedChange(parseFloat(e.target.value))}
              className="bg-transparent text-white text-sm rounded-lg px-2 py-1"
            >
              {[0.5, 1, 1.25, 1.5, 2].map((rate) => (
                <option key={rate} value={rate} className="text-black">
                  {rate}x
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}
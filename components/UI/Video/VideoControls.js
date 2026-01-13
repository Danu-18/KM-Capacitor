import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

const VideoControls = ({
  playing,
  currentTime,
  duration,
  playbackRate,
  isFullscreen,
  volume,
  muted,
  onPlayPause,
  onSeek,
  onFullscreenToggle,
  onPlaybackRateChange,
  onVolumeChange,
  onToggleMute,
  formatTime,
}) => {
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  const handleSeekChange = (e) => {
    const value = parseFloat(e.target.value);
    onSeek((value * duration) / 100);
  };

  const skipBackward = () => {
    onSeek(Math.max(0, currentTime - 5));
  };

  const skipForward = () => {
    onSeek(Math.min(duration, currentTime + 5));
  };

  const handleVolumeChange = (e) => {
    const value = parseFloat(e.target.value);
    onVolumeChange(value / 100);
  };

  const progressPercentage = (currentTime / duration) * 100 || 0;

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-black/75 py-1">
      {/* Progress bar */}
      <div
        className="w-full h-1 bg-gray-700 cursor-pointer"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const percent = (e.clientX - rect.left) / rect.width;
          onSeek(percent * duration);
        }}
      >
        <div
          className="h-full bg-blue-500"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between px-2 py-1 sm:px-4">
        <div className="flex items-center space-x-1 sm:space-x-2">
          <button
            onClick={skipBackward}
            className="flex items-center justify-center h-8 w-12 sm:h-10 sm:w-16 rounded bg-gray-800 hover:bg-gray-700 text-white"
          >
            <span className="text-xs sm:text-sm">-5s</span>
          </button>
        </div>

        <button
          onClick={onPlayPause}
          className="flex items-center justify-center h-10 w-20 sm:h-12 sm:w-24 rounded bg-blue-600 hover:bg-blue-700 text-white mx-1 sm:mx-2"
        >
          {playing ? (
            <span className="uppercase text-sm font-medium">Pause</span>
          ) : (
            <span className="uppercase text-sm font-medium">Play</span>
          )}
        </button>

        <div className="flex items-center space-x-1 sm:space-x-2">
          <button
            onClick={skipForward}
            className="flex items-center justify-center h-8 w-12 sm:h-10 sm:w-16 rounded bg-gray-800 hover:bg-gray-700 text-white"
          >
            <span className="text-xs sm:text-sm">+5s</span>
          </button>
        </div>
      </div>

      {/* Bottom row */}
      <div className="flex items-center justify-between px-2 py-1 sm:px-4">
        <div className="text-white text-xs sm:text-sm">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>
        <div className="flex items-center space-x-2">
          {/* Volume */}
          <div
            className="relative"
            onMouseEnter={() => setShowVolumeSlider(true)}
            onMouseLeave={() => setShowVolumeSlider(false)}
          >
            <button
              onClick={onToggleMute}
              className="flex items-center justify-center h-6 w-6 sm:h-8 sm:w-8 rounded-full hover:bg-gray-700 text-white"
            >
              {muted || volume === 0 ? (
                <VolumeX className="w-4 h-4 sm:w-5 sm:h-5" />
              ) : (
                <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
              )}
            </button>
            {showVolumeSlider && (
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 p-2 bg-gray-800 rounded-md z-10">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={muted ? 0 : volume * 100}
                  onChange={handleVolumeChange}
                  className="w-20 sm:w-24 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>
            )}
          </div>

          {/* Playback rate */}
          <div className="relative group">
            <button className="text-white text-xs sm:text-sm font-medium py-1 px-2 rounded hover:bg-gray-700 transition">
              {playbackRate}x ▼
            </button>
            <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block bg-gray-800 rounded shadow-lg p-1 z-10">
              {[0.5, 1, 1.25, 1.5, 2].map((rate) => (
                <button
                  key={rate}
                  className={`block w-full text-left px-3 py-1 text-xs sm:text-sm ${
                    playbackRate === rate ? 'text-blue-500' : 'text-white'
                  } hover:bg-gray-700 rounded`}
                  onClick={() => onPlaybackRateChange(rate)}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoControls;

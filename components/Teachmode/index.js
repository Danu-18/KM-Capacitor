import { useEffect, useRef, useState } from "react";
import { ArrowLeft, X } from "lucide-react";
import { useGetQuizQuestionsQuery } from "../../redux/apis/muqablaApi";
import { useRouter } from "next/router";

export default function TeachModePlayer({ 
  videoUrl, 
  quizId, 
  onBack, 
  autoplay = false,
  isInteractive = true, 
  onToggleInteractive 
}) {
  const videoRef = useRef(null);
  const [timedQuestions, setTimedQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [answered, setAnswered] = useState({});
  const [showOverlay, setShowOverlay] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const router = useRouter();
  const [volume, setVolume] = useState(0.8);
  const [feedback, setFeedback] = useState(null);
  const [wrongAnswers, setWrongAnswers] = useState([]);

  const { data: questionsRaw, isLoading } = useGetQuizQuestionsQuery(quizId);

  // --- 1. GROUPING LOGIC (Stays the same) ---
  useEffect(() => {
    if (!questionsRaw || questionsRaw.length === 0 || !videoRef.current) return;
    // ... (Your existing grouping logic here) ...
    
    // (For brevity, I'm assuming the existing grouping logic code is here)
    const timeGroups = [
      { start: 10, count: 3 }, 
      { start: 125, count: 4 }, 
      { start: 240, count: 3 }, 
    ];
    const mapped = [];
    let questionIndex = 0;
    const groupTriggerTimes = [120, 228, 280]; 

    timeGroups.forEach((group, gIndex) => {
      const groupQuestions = questionsRaw.slice(questionIndex, questionIndex + group.count);
      const triggerTime = groupTriggerTimes[gIndex] || (gIndex + 1) * 60; 

      groupQuestions.forEach((q, i) => {
        const choices = (q.options || []).map((o) => o.value);
        const correctIndex = q.options.findIndex((o) => o.is_correct);

        mapped.push({
          id: q.id,
          question: q.title,
          choices,
          correctIndex: correctIndex >= 0 ? correctIndex : 0,
          timestamp: Math.round(triggerTime), 
          groupIndex: gIndex, 
          isLastInGroup: i === groupQuestions.length - 1 
        });
      });
      questionIndex += group.count;
    });

    setTimedQuestions(mapped);
  }, [questionsRaw]);

  // --- 2. TIME TRACKER (UPDATED) ---
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => {
      if (!showOverlay) setCurrentTime(video.currentTime);
    };

    const setDur = () => setDuration(video.duration);

    const checkTime = () => {
      if (!isInteractive) return; 

      const nextQ = timedQuestions.find(
        (q) => !answered[q.id] && video.currentTime >= q.timestamp
      );

      if (nextQ && !showOverlay) {
        video.pause();
        setPlaying(false);
        setCurrentQuestion(nextQ);
        setCurrentIndex(timedQuestions.indexOf(nextQ));
        setShowOverlay(true);
      }
    };

    video.addEventListener("timeupdate", updateTime);
    video.addEventListener("timeupdate", checkTime);
    video.addEventListener("loadedmetadata", setDur);

    video.addEventListener("ended", async () => {
      setPlaying(false);
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    });

    return () => {
      video.removeEventListener("timeupdate", updateTime);
      video.removeEventListener("timeupdate", checkTime);
      video.removeEventListener("loadedmetadata", setDur);
    };
  }, [timedQuestions, answered, showOverlay, isInteractive]); // Added isInteractive to dependencies

  // ... (Keep Enter/Exit Fullscreen, TogglePlay, Skip, HandleAnswer, FormatTime logic exactly as is) ...
  // ... (Keep helper functions exactly as is) ...

  // Fullscreen helpers
  const enterFullscreen = async () => {
    const container = videoRef.current?.parentElement;
    try {
        if (container.requestFullscreen) await container.requestFullscreen();
        else if (container.webkitRequestFullscreen) await container.webkitRequestFullscreen();
        else if (container.msRequestFullscreen) await container.msRequestFullscreen();
    } catch (err) { console.error(err); }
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
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);
  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    const container = video.parentElement;
    try {
      if (!document.fullscreenElement) {
        if (container.requestFullscreen) await container.requestFullscreen();
        else if (container.webkitRequestFullscreen) await container.webkitRequestFullscreen();
        else if (container.msRequestFullscreen) await container.msRequestFullscreen();
        setTimeout(() => { video.play(); setPlaying(true); }, 300);
      } else {
        if (playing) { video.pause(); setPlaying(false); } 
        else { video.play(); setPlaying(true); }
      }
    } catch (err) { console.error(err); }
  };
  const skip = (seconds) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Math.min(Math.max(0, video.currentTime + seconds), duration);
  };
  const handleAnswer = (choiceIdx) => {
    if (choiceIdx === currentQuestion.correctIndex) {
      setFeedback({ message: "✅ Correct! Great job!", type: "correct" });
      setAnswered({ ...answered, [currentQuestion.id]: true });
      setTimeout(() => {
        setFeedback(null);
        setWrongAnswers([]);
        if (currentQuestion.isLastInGroup) {
          setShowOverlay(false);
          videoRef.current.play();
          setPlaying(true);
        } else {
          const nextIndex = currentIndex + 1;
          if (nextIndex < timedQuestions.length) {
              setCurrentQuestion(timedQuestions[nextIndex]);
              setCurrentIndex(nextIndex);
          }
        }
      }, 1200);
    } else {
      if (!wrongAnswers.includes(choiceIdx)) { setWrongAnswers([...wrongAnswers, choiceIdx]); }
      setFeedback({ message: "❌ Oh No! That’s not correct. Try again!", type: "wrong" });
    }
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

  if (isLoading) return <p>Loading...</p>;

  const uniqueMarkers = timedQuestions.filter(
    (q, index, self) => index === self.findIndex((t) => t.timestamp === q.timestamp)
  );

  return (
    <div className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] bg-black flex items-center justify-center rounded-lg overflow-hidden">
      <video
        ref={videoRef}
        src={videoUrl}
        className={`w-full h-full object-contain transition-all duration-300 ${showOverlay ? "blur-sm" : ""}`}
        autoPlay={autoplay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        playbackRate={playbackRate}
        volume={volume}
        onLoadedMetadata={async () => {
          setDuration(videoRef.current?.duration || 0);
          if (autoplay) {
             // ... (Keep existing autoplay logic) ...
             try {
              const container = videoRef.current?.parentElement;
              if (container && !document.fullscreenElement) {
                if (container.requestFullscreen) await container.requestFullscreen();
                else if (container.webkitRequestFullscreen) await container.webkitRequestFullscreen();
              }
              await videoRef.current.play();
              setPlaying(true);
            } catch (err) { console.warn(err); }
          }
        }}
      />

      {/* Top Controls */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-50 bg-transparent backdrop-blur-sm pointer-events-none">
        <button onClick={onBack || exitFullscreen} className="pointer-events-auto flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 rounded-full p-2 transition-all">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

        <div className="flex items-center gap-3 pointer-events-auto">
            {/* TOGGLE SWITCH */}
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
            <button onClick={() => router.reload()} className="flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/20 rounded-full p-2 transition-all">
                <X className="w-5 h-5 text-white" />
            </button>
        </div>
      </div>

      {/* Bottom Controls */}
      {!showOverlay && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[90%] sm:w-[80%] md:w-[70%] bg-transparent backdrop-blur-sm rounded-2xl shadow-lg p-3 sm:p-4 flex flex-col gap-3 border border-white/10">
          <div className="flex items-center gap-3 text-white text-xs sm:text-sm">
            <span>{formatTime(currentTime)}</span>
            <div className="relative flex-1 h-4 flex items-center">
              <input
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime}
                onChange={handleSeek}
                className="w-full cursor-pointer h-1 rounded-full appearance-none"
                style={{ background: `linear-gradient(to right, #6366f1 ${(currentTime / duration) * 100}%, #ddd ${(currentTime / duration) * 100}%)` }}
              />

              {/* 🛑 HIDE MARKERS IF NOT INTERACTIVE */}
              {isInteractive && uniqueMarkers.map((q, i) => (
                  <div
                    key={`marker-${q.timestamp}`}
                    className="absolute top-1/2 -translate-y-1/2 w-[4px] h-[8px] rounded-full bg-blue-400/70 shadow-[0_0_4px_rgba(96,165,250,0.5)] pointer-events-none"
                    style={{ left: `${(q.timestamp / duration) * 100}%` }}
                  />
              ))}
            </div>
            <span>{formatTime(duration)}</span>
          </div>
          
          {/* ... (Rest of controls: Play, Vol, Speed) ... */}
           <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm md:text-base">
            <button onClick={() => skip(-5)} className="bg-white/10 hover:bg-white/20 text-white rounded-md px-2 sm:px-3 py-1 font-medium">-5S</button>
            <button onClick={togglePlay} className="bg-indigo-600/80 hover:bg-indigo-700 text-white rounded-md px-4 py-1 font-semibold">{playing ? "PAUSE" : "PLAY"}</button>
            <button onClick={() => skip(5)} className="bg-white/10 hover:bg-white/20 text-white rounded-md px-2 sm:px-3 py-1 font-medium">+5S</button>
            <label className="flex items-center gap-2 text-white bg-white/10 rounded-md px-2 py-1">
              🔊 <input type="range" min="0" max="1" step="0.05" value={volume} onChange={handleVolumeChange} className="w-20 sm:w-24 accent-indigo-500 cursor-pointer" />
            </label>
            <label className="flex items-center gap-2 text-white bg-white/10 rounded-md px-2 py-1">
              <select value={playbackRate} onChange={(e) => handleSpeedChange(parseFloat(e.target.value))} className="bg-transparent text-white text-sm rounded-lg px-2 py-1">
                {[0.5, 1, 1.25, 1.5, 2].map((r) => <option key={r} value={r} className="text-black">{r}x</option>)}
              </select>
            </label>
          </div>
        </div>
      )}

      {/* 🛑 HIDE OVERLAY IF NOT INTERACTIVE (Safety check) */}
      {isInteractive && showOverlay && currentQuestion && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xl flex flex-col items-center justify-center z-[9999] p-4">
             {/* ... (Your existing Quiz Overlay JSX) ... */}
             <div className="flex space-x-2 mb-8 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full">
            {timedQuestions.map((q, i) => (
              <div key={q.id} className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${i === currentIndex ? "bg-blue-600 text-white" : answered[q.id] ? "bg-green-500 text-white" : "bg-gray-600 text-gray-300"}`}>
                {i + 1}
              </div>
            ))}
          </div>
          <div className="bg-white text-gray-900 rounded-xl shadow-xl p-6 max-w-2xl w-full text-center relative">
            <h2 className="text-lg md:text-xl font-semibold mb-6">{currentQuestion.question}</h2>
            <div className="flex flex-wrap justify-center gap-4 mb-4">
              {currentQuestion.choices.map((choice, idx) => {
                const isCorrect = idx === currentQuestion.correctIndex;
                const isWrong = wrongAnswers.includes(idx);
                let btnClass = "bg-gray-100 text-gray-900 hover:bg-blue-500 hover:text-white";
                if (isWrong) btnClass = "bg-red-500 text-white";
                if (feedback?.type === "correct" && isCorrect) btnClass = "bg-green-500 text-white";
                return (
                  <button key={idx} onClick={() => handleAnswer(idx)} disabled={feedback?.type === "correct"} className={`min-w-[120px] py-2 px-4 rounded-lg shadow transition-all duration-300 ${btnClass}`}>
                    {choice}
                  </button>
                );
              })}
            </div>
            {feedback && <div className={`mt-4 py-2 px-4 rounded-md font-medium ${feedback.type === "wrong" ? "bg-red-500 text-white" : "bg-green-500 text-white"}`}>{feedback.message}</div>}
          </div>
        </div>
      )}
    </div>
  );
}
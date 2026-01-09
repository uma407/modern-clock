import React, { useState, useEffect } from 'react';
import { Clock, Timer, Play, Pause, RotateCcw, Monitor } from 'lucide-react';

function App() {
  const [time, setTime] = useState(new Date());
  const [mode, setMode] = useState<'clock' | 'stopwatch'>('clock');

  // Stopwatch state
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [laps, setLaps] = useState<number[]>([]);

  // Clock effect
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Stopwatch effect
  useEffect(() => {
    let interval: number;
    if (isRunning) {
      interval = setInterval(() => {
        setElapsed(prev => prev + 10);
      }, 10);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatStopwatch = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  };

  const handleLap = () => {
    setLaps(prev => [...prev, elapsed]);
  };

  const resetStopwatch = () => {
    setIsRunning(false);
    setElapsed(0);
    setLaps([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-8 text-white font-sans overflow-hidden relative transition-colors duration-1000">

      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      <div className="z-10 w-full max-w-md">
        {/* Navigation */}
        <div className="flex justify-center mb-8 gap-4 bg-white/5 p-2 rounded-2xl backdrop-blur-md border border-white/10 w-fit mx-auto">
          <button
            onClick={() => setMode('clock')}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl transition-all duration-300 ${mode === 'clock' ? 'bg-white/20 shadow-lg text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <Clock size={18} />
            <span className="font-medium">Clock</span>
          </button>
          <button
            onClick={() => setMode('stopwatch')}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl transition-all duration-300 ${mode === 'stopwatch' ? 'bg-white/20 shadow-lg text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <Timer size={18} />
            <span className="font-medium">Stopwatch</span>
          </button>
        </div>

        {/* Main Display */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-12 shadow-2xl relative overflow-hidden group hover:border-white/30 transition-all duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div className="relative text-center">
            {mode === 'clock' ? (
              <div className="space-y-4">
                <div className="text-8xl font-bold tracking-tighter tabular-nums drop-shadow-2xl bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">
                  {formatTime(time)}
                </div>
                <div className="text-xl text-slate-300 font-medium tracking-wide uppercase">
                  {time.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="text-7xl font-bold tracking-tighter tabular-nums drop-shadow-2xl bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">
                  {formatStopwatch(elapsed)}
                </div>

                <div className="flex justify-center gap-4">
                  <button
                    onClick={() => setIsRunning(!isRunning)}
                    className={`p-4 rounded-full transition-all duration-300 shadow-lg border border-white/10 ${isRunning ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-400' : 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400'}`}
                  >
                    {isRunning ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" />}
                  </button>
                  <button
                    onClick={isRunning ? handleLap : resetStopwatch}
                    className="p-4 rounded-full bg-slate-500/20 hover:bg-slate-500/30 text-slate-300 transition-all duration-300 shadow-lg border border-white/10"
                  >
                    {isRunning ? <Monitor size={32} /> : <RotateCcw size={32} />}
                  </button>
                </div>

                {laps.length > 0 && (
                  <div className="mt-6 max-h-48 overflow-y-auto pr-2 custom-scrollbar space-y-2 text-left bg-black/20 rounded-xl p-4 border border-white/5">
                    {laps.slice().reverse().map((lap, i) => (
                      <div key={i} className="flex justify-between text-sm items-center py-2 border-b border-white/5 last:border-0 hover:bg-white/5 rounded px-2 transition-colors">
                        <span className="text-slate-400 font-mono">Lap {laps.length - i}</span>
                        <span className="font-mono font-bold text-slate-200">{formatStopwatch(lap)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

import { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-black text-[#00FFFF] font-mono flex flex-col screen-tear">
      <div className="scanlines" />
      <div className="noise" />

      <header className="relative z-10 w-full p-4 flex items-center justify-between border-b-4 border-[#FF00FF] bg-black">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 bg-[#00FFFF] text-black flex items-center justify-center font-bold animate-pulse">
            SYS
          </div>
          <h1 className="text-4xl font-bold glitch tracking-widest" data-text="EXEC_SNAKE.EXE">
            EXEC_SNAKE.EXE
          </h1>
        </div>

        <div className="flex flex-col items-end border-l-2 border-[#00FFFF] pl-4">
          <span className="text-sm text-[#FF00FF] tracking-widest">DATA_YIELD</span>
          <span className="text-4xl font-bold text-[#00FFFF]">
            {score.toString().padStart(6, '0')}
          </span>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-4 gap-8">
        <div className="w-full max-w-6xl flex flex-col lg:flex-row items-start justify-center gap-8">
          
          <div className="flex-1 flex justify-center w-full border-2 border-[#00FFFF] p-2 bg-[#050505] relative">
            <div className="absolute top-0 left-0 bg-[#00FFFF] text-black px-2 py-1 text-xs font-bold">
              PID: 0x8F3A
            </div>
            <SnakeGame onScoreChange={setScore} />
          </div>

          <div className="w-full lg:w-96 flex flex-col items-center gap-6">
            <div className="w-full border-2 border-[#FF00FF] bg-black p-4 relative">
              <div className="absolute top-0 right-0 bg-[#FF00FF] text-black px-2 py-1 text-xs font-bold">
                INPUT_VECTORS
              </div>
              <h2 className="text-2xl font-bold text-[#00FFFF] mb-4 mt-2">
                &gt; KEYBOARD_MAP
              </h2>
              <div className="text-lg text-[#FF00FF] space-y-2">
                <p>&gt; [W,A,S,D] : OVERRIDE_DIR</p>
                <p>&gt; [ARROWS]  : OVERRIDE_DIR</p>
                <p>&gt; [SPACE]   : HALT_PROCESS</p>
              </div>
            </div>

            <MusicPlayer />
          </div>
        </div>
      </main>
    </div>
  );
}

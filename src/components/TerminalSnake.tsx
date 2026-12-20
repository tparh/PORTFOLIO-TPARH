import { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, RotateCcw, ArrowUp, ArrowDown, ArrowRight } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

const COLS = 18;
const ROWS = 12;
const INITIAL_SNAKE: Point[] = [
  { x: 5, y: 6 },
  { x: 4, y: 6 },
  { x: 3, y: 6 },
];
const STORAGE_HIGH = 'pt-snake-high';

function randomFood(snake: Point[]): Point {
  let candidate: Point;
  let guard = 0;
  do {
    candidate = {
      x: Math.floor(Math.random() * COLS),
      y: Math.floor(Math.random() * ROWS),
    };
    guard += 1;
  } while (
    guard < 250 &&
    snake.some((s) => s.x === candidate.x && s.y === candidate.y)
  );
  return candidate;
}

function getHighScore() {
  try {
    return Number(localStorage.getItem(STORAGE_HIGH) || '0') || 0;
  } catch {
    return 0;
  }
}

export function TerminalSnake({
  onExit,
  onNewHighScore,
}: {
  onExit: () => void;
  onNewHighScore?: (score: number) => void;
}) {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>(() => randomFood(INITIAL_SNAKE));
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(getHighScore);
  const [gameOver, setGameOver] = useState(false);

  const dirRef = useRef<Point>({ x: 1, y: 0 });
  const nextDirRef = useRef<Point>({ x: 1, y: 0 });
  const snakeRef = useRef<Point[]>(INITIAL_SNAKE);
  const foodRef = useRef<Point>(food);
  const scoreRef = useRef(0);
  const highRef = useRef(highScore);

  const resetGame = useCallback(() => {
    const start = INITIAL_SNAKE.map((p) => ({ ...p }));
    const freshFood = randomFood(start);
    dirRef.current = { x: 1, y: 0 };
    nextDirRef.current = { x: 1, y: 0 };
    snakeRef.current = start;
    foodRef.current = freshFood;
    scoreRef.current = 0;
    setSnake(start);
    setFood(freshFood);
    setScore(0);
    setGameOver(false);
  }, []);

  const changeDirection = useCallback((nx: number, ny: number) => {
    const cur = dirRef.current;
    // Disallow instant 180-degree reversal
    if (cur.x + nx === 0 && cur.y + ny === 0) return;
    nextDirRef.current = { x: nx, y: ny };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
        e.preventDefault();
      }
      if (key === 'arrowup' || key === 'w') changeDirection(0, -1);
      else if (key === 'arrowdown' || key === 's') changeDirection(0, 1);
      else if (key === 'arrowleft' || key === 'a') changeDirection(-1, 0);
      else if (key === 'arrowright' || key === 'd') changeDirection(1, 0);
      else if (key === 'r' && gameOver) resetGame();
      else if (key === ' ') {
        if (gameOver) resetGame();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [changeDirection, gameOver, resetGame]);

  useEffect(() => {
    if (gameOver) return;
    const speed = Math.max(92, 155 - Math.min(score, 12) * 5);
    const id = window.setInterval(() => {
      dirRef.current = nextDirRef.current;
      const head = snakeRef.current[0];
      const nextHead: Point = {
        x: head.x + dirRef.current.x,
        y: head.y + dirRef.current.y,
      };

      const hitWall =
        nextHead.x < 0 || nextHead.x >= COLS || nextHead.y < 0 || nextHead.y >= ROWS;
      const hitSelf = snakeRef.current.some(
        (seg) => seg.x === nextHead.x && seg.y === nextHead.y
      );

      if (hitWall || hitSelf) {
        setGameOver(true);
        if (scoreRef.current > highRef.current) {
          highRef.current = scoreRef.current;
          setHighScore(scoreRef.current);
          try {
            localStorage.setItem(STORAGE_HIGH, String(scoreRef.current));
          } catch {
            // ignore
          }
          onNewHighScore?.(scoreRef.current);
        }
        return;
      }

      const ateFood =
        nextHead.x === foodRef.current.x && nextHead.y === foodRef.current.y;
      const updated = [nextHead, ...snakeRef.current];
      if (ateFood) {
        scoreRef.current += 1;
        setScore(scoreRef.current);
        const nf = randomFood(updated);
        foodRef.current = nf;
        setFood(nf);
      } else {
        updated.pop();
      }
      snakeRef.current = updated;
      setSnake(updated);
    }, speed);

    return () => window.clearInterval(id);
  }, [gameOver, score, onNewHighScore]);

  const snakeSet = new Set(snake.map((s) => `${s.x},${s.y}`));
  const headKey = `${snake[0].x},${snake[0].y}`;
  const foodKey = `${food.x},${food.y}`;

  return (
    <div className="flex flex-col gap-3 p-4">
      {/* HUD */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1 rounded border px-2 py-0.5 text-stone-300 transition-colors hover:bg-white/10 cursor-pointer"
            style={{ borderColor: '#3a3832' }}
          >
            <ArrowLeft className="h-3 w-3" />
            Shell
          </button>
          <span className="text-amber-300 font-semibold">SCORE: {score}</span>
          <span className="text-stone-400">BEST: {Math.max(highScore, score)}</span>
        </div>

        <button
          type="button"
          onClick={resetGame}
          className="inline-flex items-center gap-1 rounded border px-2 py-0.5 text-stone-300 transition-colors hover:bg-white/10 cursor-pointer"
          style={{ borderColor: '#3a3832' }}
        >
          <RotateCcw className="h-3 w-3" />
          Restart
        </button>
      </div>

      {/* Board */}
      <div
        className="relative mx-auto grid w-full max-w-[432px] overflow-hidden rounded-lg border p-1"
        style={{
          gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
          borderColor: '#2f2d28',
          backgroundColor: '#090b0f',
          gap: '2px',
        }}
      >
        {Array.from({ length: ROWS * COLS }).map((_, i) => {
          const x = i % COLS;
          const y = Math.floor(i / COLS);
          const key = `${x},${y}`;
          const isHead = key === headKey;
          const isBody = !isHead && snakeSet.has(key);
          const isFood = key === foodKey;

          return (
            <div
              key={key}
              className="aspect-square rounded-[3px]"
              style={{
                backgroundColor: isHead
                  ? '#f59e0b'
                  : isBody
                  ? '#d4a36a'
                  : isFood
                  ? '#34d399'
                  : '#14171f',
              }}
            />
          );
        })}

        {gameOver && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center"
            style={{ backgroundColor: 'rgba(9, 11, 15, 0.84)' }}
          >
            <p className="text-sm font-bold text-amber-300">GAME OVER</p>
            <p className="text-[11px] text-stone-300">
              Score: {score} · Best: {Math.max(highScore, score)}
            </p>
            <button
              type="button"
              onClick={resetGame}
              className="mt-1 rounded-md border px-3 py-1 text-[11px] font-semibold text-stone-950 bg-amber-300 border-amber-300 hover:bg-amber-200 cursor-pointer"
            >
              Play Again (Space / R)
            </button>
          </div>
        )}
      </div>

      {/* Controls helper + compact touch D-pad */}
      <div className="flex flex-col items-center gap-2">
        <p className="text-[10.5px] text-stone-400">
          Use <span className="text-stone-200">Arrow Keys</span> or{' '}
          <span className="text-stone-200">WASD</span> to steer
        </p>

        <div className="grid grid-cols-3 gap-1 sm:hidden">
          <div />
          <button
            type="button"
            onClick={() => changeDirection(0, -1)}
            aria-label="Up"
            className="flex h-8 w-8 items-center justify-center rounded border text-stone-200"
            style={{ borderColor: '#3a3832', backgroundColor: '#17191f' }}
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          <div />
          <button
            type="button"
            onClick={() => changeDirection(-1, 0)}
            aria-label="Left"
            className="flex h-8 w-8 items-center justify-center rounded border text-stone-200"
            style={{ borderColor: '#3a3832', backgroundColor: '#17191f' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => changeDirection(0, 1)}
            aria-label="Down"
            className="flex h-8 w-8 items-center justify-center rounded border text-stone-200"
            style={{ borderColor: '#3a3832', backgroundColor: '#17191f' }}
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => changeDirection(1, 0)}
            aria-label="Right"
            className="flex h-8 w-8 items-center justify-center rounded border text-stone-200"
            style={{ borderColor: '#3a3832', backgroundColor: '#17191f' }}
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

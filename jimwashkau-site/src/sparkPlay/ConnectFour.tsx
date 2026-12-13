import { useState } from 'react';
import { ArrowDown, Heart } from 'lucide-react';
import {
  C4_COLS,
  c4Full,
  c4Winner,
  dropC4Disc,
  emptyC4Board,
  type C4Board,
} from './logic';
import type { PlayerIndex } from './data';
import { ActionButton, GameHeader, MonoLabel, type GameProps } from './GameUI';

export default function ConnectFour({ names, tone, onWin }: GameProps) {
  const [board, setBoard] = useState<C4Board>(emptyC4Board);
  const [turn, setTurn] = useState<PlayerIndex>(1);
  const [winner, setWinner] = useState<PlayerIndex | null>(null);
  const [winCells, setWinCells] = useState<string[]>([]);
  const [draw, setDraw] = useState(false);
  const [lastCell, setLastCell] = useState<string | null>(null);

  function reset() {
    setBoard(emptyC4Board());
    setTurn(1);
    setWinner(null);
    setWinCells([]);
    setDraw(false);
    setLastCell(null);
  }

  function drop(col: number) {
    if (winner || draw) return;
    const result = dropC4Disc(board, col, turn);
    if (!result) {
      tone(180, 0.08);
      return;
    }

    setBoard(result.board);
    setLastCell(`${result.row}-${col}`);
    tone(turn === 1 ? 523 : 659, 0.08);

    const win = c4Winner(result.board);
    if (win) {
      setWinner(win.player);
      setWinCells(win.cells);
      tone(784, 0.35);
      onWin(win.player);
      return;
    }

    if (c4Full(result.board)) {
      setDraw(true);
      return;
    }

    setTurn(turn === 1 ? 2 : 1);
  }

  const pieces = board.flat().filter(Boolean).length;

  return (
    <div>
      <GameHeader
        number="01"
        kicker="Connect Four"
        title="Drop & Flirt"
        turn={!winner && !draw}
        turnName={names[turn - 1]}
        onReset={reset}
        status={`${pieces} / 42 discs`}
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_260px]">
        <div className="min-w-0 border border-white/10 bg-[#03060b] p-3 sm:p-4">
          <div className="mb-2 grid grid-cols-7 gap-1.5 sm:gap-2">
            {Array.from({ length: C4_COLS }, (_, col) => (
              <button
                key={col}
                type="button"
                onClick={() => drop(col)}
                disabled={Boolean(winner) || draw || board[0][col] !== 0}
                className="group flex h-9 items-center justify-center border border-transparent text-zinc-600 transition-colors hover:border-brand/40 hover:text-brand focus:outline-none focus-visible:border-brand disabled:cursor-not-allowed disabled:opacity-20"
                aria-label={`Drop a disc in column ${col + 1}`}
              >
                <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
              </button>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5 border border-brand/20 bg-[#07101d] p-1.5 sm:gap-2 sm:p-2">
            {board.map((row, rowIndex) =>
              row.map((cell, colIndex) => {
                const key = `${rowIndex}-${colIndex}`;
                const isWin = winCells.includes(key);
                const isLast = lastCell === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => drop(colIndex)}
                    disabled={Boolean(winner) || draw || board[0][colIndex] !== 0}
                    className={`relative aspect-square border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                      isWin
                        ? 'border-amber-300/80 bg-amber-300/10'
                        : 'border-white/[0.04] bg-black/60 hover:border-brand/30'
                    }`}
                    aria-label={
                      cell
                        ? `${names[cell - 1]} disc at row ${rowIndex + 1}, column ${colIndex + 1}`
                        : `Empty slot at row ${rowIndex + 1}, column ${colIndex + 1}`
                    }
                  >
                    {cell ? (
                      <span
                        className={`spark-disc absolute inset-[9%] flex items-center justify-center ${
                          isLast ? 'spark-disc-drop' : ''
                        } ${cell === 1 ? 'bg-rose-500' : 'bg-brand'} ${
                          isWin ? 'ring-2 ring-amber-200 ring-offset-2 ring-offset-black' : ''
                        }`}
                      >
                        <span
                          className={`h-1/2 w-1/2 border ${
                            cell === 1 ? 'border-rose-200/40' : 'border-blue-200/40'
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    ) : (
                      <span className="absolute inset-[34%] border border-white/[0.06]" aria-hidden="true" />
                    )}
                  </button>
                );
              }),
            )}
          </div>
        </div>

        <aside className="flex flex-col gap-4">
          <div className="border border-white/10 bg-zinc-950 p-5">
            <MonoLabel>Match status</MonoLabel>
            <div className="mt-4 space-y-3">
              {[1, 2].map((player) => (
                <div
                  key={player}
                  className={`flex items-center justify-between border px-3 py-3 ${
                    turn === player && !winner && !draw
                      ? 'border-brand/40 bg-brand/[0.07]'
                      : 'border-white/10 bg-white/[0.02]'
                  }`}
                >
                  <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                    <span
                      className={`h-3 w-3 ${player === 1 ? 'bg-rose-500' : 'bg-brand'}`}
                      aria-hidden="true"
                    />
                    {names[player - 1]}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">
                    {turn === player && !winner && !draw ? 'LIVE' : 'WAIT'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {winner ? (
            <div className="border border-amber-300/30 bg-amber-300/[0.06] p-5">
              <MonoLabel className="text-amber-300">Round complete</MonoLabel>
              <p className="mt-3 text-xl font-black uppercase leading-tight">
                {names[winner - 1]} takes it.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Four in a row. The other player owes the room one honest answer.
              </p>
              <ActionButton onClick={reset} className="mt-5 w-full">
                Rematch
              </ActionButton>
            </div>
          ) : draw ? (
            <div className="border border-white/15 bg-white/[0.03] p-5">
              <MonoLabel>Board full</MonoLabel>
              <p className="mt-3 text-xl font-black uppercase leading-tight">A draw. Suspicious.</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Nobody wins, everybody answers the prompt.
              </p>
              <ActionButton onClick={reset} className="mt-5 w-full">
                Run it back
              </ActionButton>
            </div>
          ) : (
            <div className="border border-white/10 bg-zinc-950 p-5">
              <MonoLabel>How to win</MonoLabel>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Drop a disc in any column. Line up four of your color in a row, column, or diagonal.
              </p>
              <div className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                <Heart size={12} className="text-rose-400" aria-hidden="true" />
                Loser reads the next prompt
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

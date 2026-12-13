import { useState } from 'react';
import type { PlayerIndex } from './data';
import { tttWinner, type TttBoard } from './logic';
import { ActionButton, GameHeader, MonoLabel, type GameProps } from './GameUI';

const emptyBoard: TttBoard = Array(9).fill(0);

export default function TicTacToe({ names, tone, onWin }: GameProps) {
  const [board, setBoard] = useState<TttBoard>(emptyBoard);
  const [turn, setTurn] = useState<PlayerIndex>(1);
  const [winner, setWinner] = useState<PlayerIndex | null>(null);
  const [winLine, setWinLine] = useState<number[]>([]);
  const [round, setRound] = useState(1);

  function reset(nextRound = false) {
    setBoard(emptyBoard);
    setWinner(null);
    setWinLine([]);
    setTurn(nextRound ? (round % 2 === 1 ? 2 : 1) : 1);
    if (nextRound) setRound((value) => value + 1);
  }

  function play(index: number) {
    if (winner || board[index]) return;
    const next = [...board];
    next[index] = turn;
    setBoard(next);
    tone(turn === 1 ? 540 : 680, 0.07);

    const result = tttWinner(next);
    if (result) {
      setWinner(result.player);
      setWinLine(result.line);
      tone(820, 0.3);
      onWin(result.player);
      return;
    }

    if (next.every(Boolean)) {
      setWinner(null);
      setWinLine([]);
      return;
    }

    setTurn(turn === 1 ? 2 : 1);
  }

  const filled = board.filter(Boolean).length;
  const isDraw = filled === 9 && !winner;

  return (
    <div>
      <GameHeader
        number="02"
        kicker="Tic Tac Toe"
        title="Hearts vs Flames"
        turn={!winner && !isDraw}
        turnName={names[turn - 1]}
        onReset={() => reset()}
        status={`Round ${round}`}
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_260px]">
        <div className="relative mx-auto w-full max-w-[520px] border border-white/10 bg-[#03060b] p-4 sm:p-6">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {board.map((cell, index) => {
              const won = winLine.includes(index);
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => play(index)}
                  disabled={Boolean(cell) || Boolean(winner) || isDraw}
                  className={`spark-ttt-cell relative flex aspect-square items-center justify-center border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:cursor-default ${
                    won
                      ? 'border-amber-300/70 bg-amber-300/[0.08]'
                      : 'border-white/10 bg-black/60 hover:border-brand/50 hover:bg-brand/[0.04]'
                  }`}
                  aria-label={
                    cell
                      ? `${names[cell - 1]} played ${cell === 1 ? 'X' : 'O'}`
                      : `Play square ${index + 1}`
                  }
                >
                  {cell ? (
                    <span
                      className={`text-5xl font-black leading-none sm:text-6xl ${
                        cell === 1 ? 'text-rose-400' : 'text-brand'
                      } ${won ? 'spark-pop' : ''}`}
                    >
                      {cell === 1 ? 'X' : 'O'}
                    </span>
                  ) : (
                    <span className="h-2 w-2 border border-white/[0.08]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <aside className="flex flex-col gap-4">
          <div className="border border-white/10 bg-zinc-950 p-5">
            <MonoLabel>Scoreboard</MonoLabel>
            <div className="mt-4 space-y-3">
              {[1, 2].map((player) => (
                <div
                  key={player}
                  className={`flex items-center justify-between border px-3 py-3 ${
                    turn === player && !winner && !isDraw
                      ? 'border-brand/40 bg-brand/[0.07]'
                      : 'border-white/10 bg-white/[0.02]'
                  }`}
                >
                  <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                    <span className={player === 1 ? 'text-rose-400' : 'text-brand'}>
                      {player === 1 ? 'X' : 'O'}
                    </span>
                    {names[player - 1]}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">
                    {turn === player && !winner && !isDraw ? 'LIVE' : 'WAIT'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {winner ? (
            <div className="border border-amber-300/30 bg-amber-300/[0.06] p-5">
              <MonoLabel className="text-amber-300">Round complete</MonoLabel>
              <p className="mt-3 text-xl font-black uppercase leading-tight">
                {names[winner - 1]} wins.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Keep the lead or hand it back. The next prompt is on the table.
              </p>
              <div className="mt-5 grid gap-2">
                <ActionButton onClick={() => reset(true)}>Next round</ActionButton>
                <ActionButton onClick={() => reset()} variant="ghost">
                  Reset match
                </ActionButton>
              </div>
            </div>
          ) : isDraw ? (
            <div className="border border-white/15 bg-white/[0.03] p-5">
              <MonoLabel>Stalemate</MonoLabel>
              <p className="mt-3 text-xl font-black uppercase leading-tight">Nobody blinked.</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                A draw is a sign. Ask the prompt and try again.
              </p>
              <ActionButton onClick={() => reset(true)} className="mt-5 w-full">
                Next round
              </ActionButton>
            </div>
          ) : (
            <div className="border border-white/10 bg-zinc-950 p-5">
              <MonoLabel>The rule</MonoLabel>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Three in a row wins. Best-of-three if you are both taking it seriously.
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { Crown } from 'lucide-react';
import type { PlayerIndex } from './data';
import {
  applyCheckersMove,
  checkersMoves,
  checkersPieces,
  initialCheckersBoard,
  type CheckersBoard,
  type CheckersMove,
  type Position,
} from './logic';
import { ActionButton, GameHeader, MonoLabel, type GameProps } from './GameUI';

function owner(cell: number): PlayerIndex | null {
  if (cell === 1 || cell === 3) return 1;
  if (cell === 2 || cell === 4) return 2;
  return null;
}

function isKing(cell: number) {
  return cell === 3 || cell === 4;
}

function samePosition(a: Position, b: Position) {
  return a[0] === b[0] && a[1] === b[1];
}

export default function Checkers({ names, tone, onWin }: GameProps) {
  const [board, setBoard] = useState<CheckersBoard>(initialCheckersBoard);
  const [turn, setTurn] = useState<PlayerIndex>(1);
  const [selected, setSelected] = useState<Position | null>(null);
  const [chain, setChain] = useState<Position | null>(null);
  const [winner, setWinner] = useState<PlayerIndex | null>(null);
  const [lastMove, setLastMove] = useState<CheckersMove | null>(null);

  const legalMoves = useMemo(() => checkersMoves(board, turn), [board, turn]);
  const activeMoves = useMemo(
    () => (chain ? legalMoves.filter((move) => samePosition(move.from, chain)) : legalMoves),
    [chain, legalMoves],
  );
  const selectable = useMemo(() => activeMoves.map((move) => move.from), [activeMoves]);

  const canSelect = (position: Position) => selectable.some((item) => samePosition(item, position));

  function reset() {
    setBoard(initialCheckersBoard());
    setTurn(1);
    setSelected(null);
    setChain(null);
    setWinner(null);
    setLastMove(null);
  }

  function execute(move: CheckersMove) {
    const result = applyCheckersMove(board, move, turn);
    setBoard(result.board);
    setLastMove(move);
    setSelected(null);
    tone(move.captured ? 700 : 520, 0.08);

    if (result.promoted) tone(880, 0.2);

    if (result.moreCaptures) {
      setSelected(move.to);
      setChain(move.to);
      return;
    }

    const nextTurn: PlayerIndex = turn === 1 ? 2 : 1;
    const nextMoves = checkersMoves(result.board, nextTurn);
    const nextPieces = checkersPieces(result.board, nextTurn);

    if (nextPieces === 0 || nextMoves.length === 0) {
      setWinner(turn);
      setChain(null);
      tone(880, 0.35);
      onWin(turn);
      return;
    }

    setTurn(nextTurn);
    setChain(null);
    setSelected(null);
  }

  function handleSquare(row: number, col: number) {
    if (winner) return;
    const position: Position = [row, col];

    if (selected) {
      const move = activeMoves.find(
        (candidate) => samePosition(candidate.from, selected) && samePosition(candidate.to, position),
      );
      if (move) {
        execute(move);
        return;
      }
    }

    if (owner(board[row][col]) === turn && canSelect(position)) {
      setSelected(position);
      tone(420, 0.06);
      return;
    }

    setSelected(null);
  }

  const targets = selected
    ? activeMoves.filter((move) => samePosition(move.from, selected)).map((move) => move.to)
    : [];

  return (
    <div>
      <GameHeader
        number="03"
        kicker="Checkers"
        title="Crown Your Match"
        turn={!winner}
        turnName={names[turn - 1]}
        onReset={reset}
        status={`${checkersPieces(board, 1)} v ${checkersPieces(board, 2)} pieces`}
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_260px]">
        <div className="mx-auto w-full max-w-[560px] border border-white/10 bg-[#03060b] p-3 sm:p-4">
          <div className="grid grid-cols-8 border border-brand/20">
            {board.map((row, rowIndex) =>
              row.map((cell, colIndex) => {
                const dark = (rowIndex + colIndex) % 2 === 1;
                const position: Position = [rowIndex, colIndex];
                const isSelected = selected ? samePosition(selected, position) : false;
                const isTarget = targets.some((target) => samePosition(target, position));
                const wasFrom = lastMove ? samePosition(lastMove.from, position) : false;
                const wasTo = lastMove ? samePosition(lastMove.to, position) : false;

                return (
                  <button
                    key={`${rowIndex}-${colIndex}`}
                    type="button"
                    onClick={() => dark && handleSquare(rowIndex, colIndex)}
                    disabled={!dark || Boolean(winner)}
                    className={`relative flex aspect-square items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                      dark ? 'bg-[#0b1624]' : 'bg-[#1b2635]'
                    } ${isSelected ? 'ring-2 ring-inset ring-amber-300' : ''} ${
                      wasFrom || wasTo ? 'bg-[#12283c]' : ''
                    } ${dark ? 'cursor-pointer' : 'cursor-default'}`}
                    aria-label={
                      dark
                        ? `Row ${rowIndex + 1}, column ${colIndex + 1}${
                            cell ? `, ${names[(owner(cell) ?? 1) - 1]} piece` : ', empty'
                          }`
                        : 'Unplayable square'
                    }
                  >
                    {isTarget ? (
                      <span
                        className={`absolute inset-[30%] ${
                          cell ? 'border-2 border-amber-300/70' : 'border border-amber-300/70 bg-amber-300/20'
                        }`}
                        aria-hidden="true"
                      />
                    ) : null}
                    {cell ? (
                      <span
                        className={`checker-piece relative flex h-[82%] w-[82%] items-center justify-center rounded-full border-2 ${
                          owner(cell) === 1
                            ? 'border-rose-200/40 bg-rose-500'
                            : 'border-blue-200/40 bg-brand'
                        } ${isSelected ? 'scale-105 ring-2 ring-amber-300 ring-offset-2 ring-offset-[#0b1624]' : ''}`}
                      >
                        <span
                          className={`flex h-[58%] w-[58%] items-center justify-center rounded-full border ${
                            owner(cell) === 1 ? 'border-rose-900/30' : 'border-blue-950/40'
                          }`}
                        >
                          {isKing(cell) ? (
                            <Crown size={14} className="text-white/90" aria-label="King" />
                          ) : null}
                        </span>
                      </span>
                    ) : null}
                  </button>
                );
              }),
            )}
          </div>
          <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600">
            Captures are mandatory. Multi-jumps keep the turn.
          </p>
        </div>

        <aside className="flex flex-col gap-4">
          <div className="border border-white/10 bg-zinc-950 p-5">
            <MonoLabel>Board status</MonoLabel>
            <div className="mt-4 space-y-3">
              {[1, 2].map((player) => (
                <div
                  key={player}
                  className={`flex items-center justify-between border px-3 py-3 ${
                    turn === player && !winner
                      ? 'border-brand/40 bg-brand/[0.07]'
                      : 'border-white/10 bg-white/[0.02]'
                  }`}
                >
                  <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                    <span
                      className={`h-3 w-3 rounded-full ${
                        player === 1 ? 'bg-rose-500' : 'bg-brand'
                      }`}
                      aria-hidden="true"
                    />
                    {names[player - 1]}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">
                    {checkersPieces(board, player as PlayerIndex)} left
                  </span>
                </div>
              ))}
            </div>
          </div>

          {winner ? (
            <div className="border border-amber-300/30 bg-amber-300/[0.06] p-5">
              <MonoLabel className="text-amber-300">Match complete</MonoLabel>
              <p className="mt-3 text-xl font-black uppercase leading-tight">
                {names[winner - 1]} takes the crown.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                The other player picks the next prompt. No appeals.
              </p>
              <ActionButton onClick={reset} className="mt-5 w-full">
                Rematch
              </ActionButton>
            </div>
          ) : (
            <div className="border border-white/10 bg-zinc-950 p-5">
              <MonoLabel>How to play</MonoLabel>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Tap one of your pieces, then tap a highlighted square. Reach the far side to crown a king.
              </p>
              <div className="mt-5 border-t border-white/10 pt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-zinc-500">
                {names[turn - 1]} to move
                {chain ? ' · continue the jump' : ''}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

import type { PlayerIndex } from './data';

export type Cell = 0 | PlayerIndex;
export type Position = [row: number, col: number];

/* ------------------------------------------------------------------ */
/* Connect Four                                                        */
/* ------------------------------------------------------------------ */

export const C4_ROWS = 6;
export const C4_COLS = 7;

export type C4Board = Cell[][];

export function emptyC4Board(): C4Board {
  return Array.from({ length: C4_ROWS }, () => Array<Cell>(C4_COLS).fill(0));
}

export function dropC4Disc(
  board: C4Board,
  col: number,
  player: PlayerIndex,
): { board: C4Board; row: number } | null {
  for (let row = C4_ROWS - 1; row >= 0; row -= 1) {
    if (board[row][col] === 0) {
      const next = board.map((line) => [...line]);
      next[row][col] = player;
      return { board: next, row };
    }
  }
  return null;
}

export function c4Winner(board: C4Board): { player: PlayerIndex; cells: string[] } | null {
  const directions: Position[] = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];

  for (let row = 0; row < C4_ROWS; row += 1) {
    for (let col = 0; col < C4_COLS; col += 1) {
      const player = board[row][col];
      if (!player) continue;
      for (const [dr, dc] of directions) {
        const cells: string[] = [];
        for (let step = 0; step < 4; step += 1) {
          const r = row + dr * step;
          const c = col + dc * step;
          if (r < 0 || r >= C4_ROWS || c < 0 || c >= C4_COLS) break;
          if (board[r][c] !== player) break;
          cells.push(`${r}-${c}`);
        }
        if (cells.length === 4) return { player, cells };
      }
    }
  }
  return null;
}

export function c4Full(board: C4Board): boolean {
  return board.every((row) => row.every((cell) => cell !== 0));
}

/* ------------------------------------------------------------------ */
/* Tic Tac Toe                                                         */
/* ------------------------------------------------------------------ */

export type TttBoard = Cell[];

export const TTT_LINES: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function tttWinner(board: TttBoard): { player: PlayerIndex; line: number[] } | null {
  for (const line of TTT_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a] as PlayerIndex, line };
    }
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Checkers                                                            */
/* ------------------------------------------------------------------ */

export type CheckerCell = 0 | 1 | 2 | 3 | 4; // 1/2 regular, 3/4 kings
export type CheckersBoard = CheckerCell[][];

export interface CheckersMove {
  from: Position;
  to: Position;
  captured?: Position;
}

export function initialCheckersBoard(): CheckersBoard {
  const board: CheckersBoard = Array.from({ length: 8 }, () => Array<CheckerCell>(8).fill(0));
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      if ((row + col) % 2 !== 1) continue;
      if (row < 3) board[row][col] = 2;
      if (row > 4) board[row][col] = 1;
    }
  }
  return board;
}

function pieceOwner(cell: CheckerCell): PlayerIndex | null {
  if (cell === 1 || cell === 3) return 1;
  if (cell === 2 || cell === 4) return 2;
  return null;
}

function pieceIsKing(cell: CheckerCell): boolean {
  return cell === 3 || cell === 4;
}

function promotedPiece(player: PlayerIndex): CheckerCell {
  return player === 1 ? 3 : 4;
}

function movesFrom(
  board: CheckersBoard,
  player: PlayerIndex,
  from: Position,
  capturesOnly = false,
): CheckersMove[] {
  const [row, col] = from;
  if (pieceOwner(board[row][col]) !== player) return [];

  const dirs: Position[] = pieceIsKing(board[row][col])
    ? [
        [-1, -1],
        [-1, 1],
        [1, -1],
        [1, 1],
      ]
    : player === 1
      ? [
          [-1, -1],
          [-1, 1],
        ]
      : [
          [1, -1],
          [1, 1],
        ];

  const moves: CheckersMove[] = [];

  for (const [dr, dc] of dirs) {
    const nextRow = row + dr;
    const nextCol = col + dc;
    if (nextRow < 0 || nextRow > 7 || nextCol < 0 || nextCol > 7) continue;

    if (board[nextRow][nextCol] === 0) {
      if (!capturesOnly) moves.push({ from, to: [nextRow, nextCol] });
      continue;
    }

    if (pieceOwner(board[nextRow][nextCol]) === player) continue;

    const jumpRow = row + dr * 2;
    const jumpCol = col + dc * 2;
    if (jumpRow < 0 || jumpRow > 7 || jumpCol < 0 || jumpCol > 7) continue;
    if (board[jumpRow][jumpCol] !== 0) continue;

    moves.push({
      from,
      to: [jumpRow, jumpCol],
      captured: [nextRow, nextCol],
    });
  }

  return moves;
}

export function checkersMoves(
  board: CheckersBoard,
  player: PlayerIndex,
  from?: Position,
): CheckersMove[] {
  if (from) {
    const moves = movesFrom(board, player, from);
    const captures = moves.filter((move) => move.captured);
    return captures.length > 0 ? captures : moves;
  }

  const all: CheckersMove[] = [];
  for (let row = 0; row < 8; row += 1) {
    for (let col = 0; col < 8; col += 1) {
      if (pieceOwner(board[row][col]) === player) {
        all.push(...movesFrom(board, player, [row, col]));
      }
    }
  }

  const captures = all.filter((move) => move.captured);
  return captures.length > 0 ? captures : all;
}

export function applyCheckersMove(
  board: CheckersBoard,
  move: CheckersMove,
  player: PlayerIndex,
): { board: CheckersBoard; promoted: boolean; moreCaptures: boolean } {
  const next = board.map((row) => [...row]);
  const [fromRow, fromCol] = move.from;
  const [toRow, toCol] = move.to;
  const movingPiece = board[fromRow][fromCol];
  const reachesBackRank = player === 1 ? toRow === 0 : toRow === 7;
  const promoted = reachesBackRank && !pieceIsKing(movingPiece);

  next[toRow][toCol] = promoted ? promotedPiece(player) : movingPiece;
  next[fromRow][fromCol] = 0;
  if (move.captured) {
    next[move.captured[0]][move.captured[1]] = 0;
  }

  const moreCaptures =
    !promoted &&
    checkersMoves(next, player, [toRow, toCol]).some((nextMove) => nextMove.captured);

  return { board: next, promoted, moreCaptures };
}

export function checkersPieces(board: CheckersBoard, player: PlayerIndex): number {
  return board.reduce(
    (total, row) =>
      total + row.reduce<number>((count, cell) => count + (pieceOwner(cell) === player ? 1 : 0), 0),
    0,
  );
}

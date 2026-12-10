import { expect, it } from "vitest";
import { candidates, conflicts, countSolutions } from "@/lib/mini-sudoku/game";
import { puzzles } from "@/lib/mini-sudoku/puzzles";

it("verifies a conflict-free wrong entry leaves another cell without candidates", () => {
  const board = [...puzzles[0]];
  expect(candidates(board, 7)).toEqual([6]);
  board[1] = 6;
  expect(conflicts(board)).toEqual([]);
  expect(candidates(board, 7)).toEqual([]);
  expect(countSolutions(board)).toBe(0);
});

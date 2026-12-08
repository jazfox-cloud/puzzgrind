import { expect, it } from "vitest";
import { hint } from "@/lib/mini-sudoku/game";
import { puzzles } from "@/lib/mini-sudoku/puzzles";

it("uses a single candidate without modifying the starting board", () => {
  const board = [...puzzles[0]];
  expect(hint(board)).toEqual({ index: 3, value: 2 });
  expect(board).toEqual(puzzles[0]);
});

it("does not provide a hint for conflicting entries", () => {
  const board = [...puzzles[0]];
  board[1] = 5;
  expect(hint(board)).toBeNull();
});

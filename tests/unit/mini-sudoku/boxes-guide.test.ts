import { expect, it } from "vitest";
import { candidates } from "@/lib/mini-sudoku/game";
import { puzzles } from "@/lib/mini-sudoku/puzzles";

it("verifies the box removes 6 from the guide example", () => {
  const puzzle = puzzles[0];
  const row = puzzle.slice(12, 18);
  const column = puzzle.filter((_, index) => index % 6 === 2);
  const box = [12, 13, 14, 18, 19, 20].map((index) => puzzle[index]);
  expect([1, 2, 3, 4, 5, 6].filter((n) => !row.includes(n) && !column.includes(n))).toEqual([4, 6]);
  expect(box).toContain(6);
  expect(candidates(puzzle, 14)).toEqual([4]);
});

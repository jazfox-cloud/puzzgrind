import Link from "next/link";
import { GuideShell } from "@/components/guides/GuideShell";
import { getBuildAppEnvironment } from "@/lib/build-environment";
import { createPageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return createPageMetadata({ title: "How 2×3 Boxes Work in 6×6 Sudoku", description: "Learn where the boxes are in a 6×6 Sudoku and use one to find a number in a worked puzzle.", path: "/guides/6x6-sudoku-boxes" }, getBuildAppEnvironment());
}

export default function BoxesGuide() {
  return <GuideShell title="How 2×3 Boxes Work in 6×6 Sudoku">
    <p>In PuzzGrind&apos;s 6×6 Mini Sudoku, each outlined box is <strong>2 rows high and 3 columns wide</strong>. Fill every row, every column and every box with the numbers 1 through 6 once each.</p>
    <h2 className="!mt-9 text-2xl font-black text-emerald-950">Find the box around a cell</h2>
    <p>Thicker lines divide the grid after columns 3 and rows 2 and 4. For example, row 3, column 3 belongs to the box covering rows 3–4 and columns 1–3. A number elsewhere in that box cannot be entered again, even when it is in a different row and column.</p>
    <h2 className="!mt-9 text-2xl font-black text-emerald-950">Worked example</h2>
    <p>This is PuzzGrind&apos;s first practice puzzle; dots are empty cells.</p>
    <pre aria-label="First practice puzzle; dots are empty cells" className="overflow-x-auto rounded-2xl bg-emerald-950 p-5 text-base leading-7 text-white sm:text-lg">{`5 . 3 | . . .\n4 . 2 | 3 1 .\n------+------\n1 2 . | 5 3 .\n6 . . | 4 . 1\n------+------\n. . . | . 4 3\n. 4 1 | 6 5 .`}</pre>
    <ol className="list-decimal space-y-2 pl-6"><li>Look at <strong>row 3, column 3</strong>. Its row has 1, 2, 3 and 5; its column has 1, 2 and 3. Checking those alone leaves 4 or 6.</li><li>Its 2×3 box contains a 6 in row 4, column 1. Remove 6 from the possibilities.</li><li>Only <strong>4</strong> remains, so enter 4 in row 3, column 3.</li></ol>
    <p>Check all three areas for each cell. Thicker borders mark boxes; a 6×6 puzzle need not use 3×3 boxes.</p>
    <p><Link className="font-bold text-emerald-900 underline underline-offset-4" href="/games/mini-sudoku">Play Mini Sudoku</Link> · <Link className="font-bold text-emerald-900 underline underline-offset-4" href="/guides/6x6-sudoku-notes">Keep candidate notes</Link></p>
  </GuideShell>;
}

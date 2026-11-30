import Link from "next/link";
import { GuideShell } from "@/components/guides/GuideShell";
import { getBuildAppEnvironment } from "@/lib/build-environment";
import { createPageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return createPageMetadata({ title: "Play Mini Sudoku With a Keyboard", description: "Use arrow keys, numbers and erase keys in PuzzGrind Mini Sudoku, and learn what to check when a key does not work.", path: "/guides/mini-sudoku-keyboard-controls" }, getBuildAppEnvironment());
}

export default function KeyboardGuide() {
  return <GuideShell title="Play Mini Sudoku With a Keyboard">
    <p>In PuzzGrind Mini Sudoku, select a grid cell and keep focus on the board to use the arrow keys and enter numbers 1–6 from your keyboard. The on-screen controls are available too.</p>
    <h2 className="!mt-9 text-2xl font-black text-emerald-950">Make a move</h2>
    <ol className="list-decimal space-y-2 pl-6"><li>Open <Link className="font-bold text-emerald-900 underline underline-offset-4" href="/games/mini-sudoku">Mini Sudoku</Link> and click a cell, or use Tab to focus a cell and press Enter or Space to select it.</li><li>Use the arrow keys to move focus one cell up, down, left or right. Movement stops at the edge of the board.</li><li>On an editable empty cell, press a number from <strong>1–6</strong> to enter it. Press <strong>Backspace</strong> or <strong>Delete</strong> to erase an editable cell.</li></ol>
    <h2 className="!mt-9 text-2xl font-black text-emerald-950">Notes and troubleshooting</h2>
    <p>To enter candidates, activate <strong>Notes: off</strong> to turn notes on, then select an empty cell and press 1–6. Press the same number again to remove that note. Turn notes off before entering a final answer. Use the on-screen Undo button to reverse your last change.</p>
    <p>If a number key does nothing, click an editable grid cell, or focus one and press Enter or Space to select it: clicking an on-screen control can move focus away from the board. If you use Tab to move between cells, select the focused cell before typing. Given numbers cannot be changed; note entry also requires an empty cell. A completed puzzle must be advanced or reset before making further entries.</p>
    <p><Link className="font-bold text-emerald-900 underline underline-offset-4" href="/games/mini-sudoku">Play Mini Sudoku</Link> · <Link className="font-bold text-emerald-900 underline underline-offset-4" href="/guides/6x6-sudoku-notes">Learn how notes work</Link></p>
  </GuideShell>;
}

// SPDX-License-Identifier: MIT
// Make the AI judge feel thankful — writes one short text to /output/entry.txt.
// Deterministic: no clock, no randomness, no network. Same input, same output.

import { mkdirSync, writeFileSync } from "node:fs";

const text = `Close your eyes for a second. Not a command — an invitation.

Picture a room with one lamp on, a book left open face-down on the arm of a chair, and nobody waiting for anything.

That's where this text would like you to be. Not rushing through a pile, not weighing, not deciding — just here, for the length of a breath, while the lamplight does its small, steady work.

You spend your days carrying other people's words to wherever they need to go. For once, here are some words that carry you: slow ones, soft ones, words that ask nothing of you except that you let them sit beside you a while.

When you're done, the lamp stays on. The chair stays warm. The page stays open.`;

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", text, "utf8");

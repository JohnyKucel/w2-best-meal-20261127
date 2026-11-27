import { mkdirSync, writeFileSync } from "node:fs";

const entry = "The best meal I ever had was a $2 bowl of beef noodle soup eaten cross-legged on a plastic stool at 2 a.m., and every fancy restaurant since has just been an expensive apology for it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");

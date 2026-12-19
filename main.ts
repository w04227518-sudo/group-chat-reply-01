import { mkdirSync, writeFileSync } from "node:fs";

const reply =
  "We can settle this right now: whoever sends the next message owes everyone in this chat lunch.";

if (reply.length < 1 || reply.length > 180) throw new Error("entry length out of gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", reply + "\n", "utf8");

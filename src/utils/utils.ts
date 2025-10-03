import path from "path";
import fs from "fs";

export function foo() {
  console.log(path.basename);
  console.log(fs.readFile);
}

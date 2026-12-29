const fs = require("fs");
const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = fs.readdirSync(inputDirectory)[0];
const text = fs.readFileSync(inputDirectory + "/" + inputName, "utf8");
const answer = text.split("\n").map(function (line) {
  const characters = [...line];
  for (let index = 0; index + 1 < characters.length; index += 2) {
    const first = characters[index];
    characters[index] = characters[index + 1];
    characters[index + 1] = first;
  }
  return characters.join("");
}).join("\n");
fs.writeFileSync(outputDirectory + "/" + inputName.slice(0, -3) + ".out", answer);

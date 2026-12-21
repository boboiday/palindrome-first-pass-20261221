// Longest palindromic substring length, one answer per input line.
//
// Every line is handled as raw bytes. The brief promises printable
// ASCII, so a byte and a character are the same thing here, and
// comparing bytes keeps the check exact: capitals differ from
// lowercase, blanks and punctuation are ordinary characters, and
// nothing is trimmed or folded away.
//
// The scan is Manacher's method, run twice per line: once for
// palindromes centred on a character (odd lengths) and once for
// palindromes centred in a gap (even lengths). Working on the plain
// bytes avoids any separator trick, which matters because characters
// people often borrow as separators can legitimately occur in a line.
// Each pass reuses the rightmost reach found so far, so the whole
// line costs linear time even when it is thousands of repeats.

const fs = require("fs");
const path = require("path");

// Longest palindromic run inside bytes[start..end), returned as a length.
function longestInLine(bytes, start, end) {
  const n = end - start;
  if (n <= 1) return n;

  let best = 1;
  const radius = new Int32Array(n);

  // Odd lengths: radius[i] counts how far the palindrome centred at
  // position i stretches, including the centre itself.
  let left = 0;
  let right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 1 : Math.min(radius[left + right - i], right - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      bytes[start + i - k] === bytes[start + i + k]
    ) {
      k++;
    }
    radius[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > right) {
      left = i - k + 1;
      right = i + k - 1;
    }
  }

  // Even lengths: radius[i] is the half-length of the widest
  // palindrome whose centre sits just before position i.
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 0 : Math.min(radius[left + right - i + 1], right - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      bytes[start + i - k - 1] === bytes[start + i + k]
    ) {
      k++;
    }
    radius[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > right) {
      left = i - k;
      right = i + k - 1;
    }
  }

  return best;
}

function solve(inputPath, outputPath) {
  const data = fs.readFileSync(inputPath);
  const answers = [];

  // Walk the buffer line by line. A newline closes a line; whatever
  // follows the final newline is not another line, so an input that
  // ends with a newline produces no extra answer, and a completely
  // empty input produces none at all.
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 10) {
      answers.push(String(longestInLine(data, lineStart, i)));
      lineStart = i + 1;
    }
  }
  if (lineStart < data.length) {
    answers.push(String(longestInLine(data, lineStart, data.length)));
  }

  const text = answers.length === 0 ? "" : answers.join("\n") + "\n";
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, text);
}

function main() {
  const args = process.argv.slice(2);
  if (args.length >= 2) {
    // Handy for local runs: explicit input and output paths.
    solve(args[0], args[1]);
    return;
  }

  // Grader layout: a single .in file under /input, answers written
  // to the matching .out name under /output.
  const names = fs
    .readdirSync("/input")
    .filter((name) => name.endsWith(".in"))
    .sort();
  if (names.length === 0) return;
  const inputName = names[0];
  const outputName = inputName.slice(0, -3) + ".out";
  solve(path.join("/input", inputName), path.join("/output", outputName));
}

main();

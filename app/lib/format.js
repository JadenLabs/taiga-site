// Compact number formatting that matches the bot's idle-game vibe.
const UNITS = [
  { v: 1e12, s: "T" },
  { v: 1e9, s: "B" },
  { v: 1e6, s: "M" },
  { v: 1e3, s: "K" },
];

export function formatCompact(n) {
  const num = Number(n) || 0;
  for (const { v, s } of UNITS) {
    if (Math.abs(num) >= v) {
      const val = num / v;
      return `${val >= 100 ? val.toFixed(0) : val.toFixed(1).replace(/\.0$/, "")}${s}`;
    }
  }
  return num.toLocaleString("en-US");
}

export function fuzzyMatch(student: string, correct: string): boolean {
  const normalise = (s: string) =>
    s.trim().toLowerCase()
      .replace(/[.,!?;:'"\-–—x×]/g, "")
      .replace(/\s+/g, " ");

  const s = normalise(student);
  const c = normalise(correct);

  if (s === c) return true;
  if (s.includes(c) || c.includes(s)) return true;

  const stripSuffix = (v: string) =>
    v.replace(/s$/, "").replace(/years?$/, "").replace(/times?$/, "").trim();
  if (stripSuffix(s) === stripSuffix(c)) return true;

  const toNumber = (v: string): number | null => {
    let n = v.replace(/[,x×\s]/g, "");
    n = n.replace(/thousand/g, "000");
    n = n.replace(/million/g, "000000");
    n = n.replace(/billion/g, "000000000");
    const parts = v.toLowerCase().split(/\s+/);
    if (parts.length === 2) {
      const num = parseFloat(parts[0]);
      if (!isNaN(num)) {
        if (parts[1].startsWith("thousand")) return num * 1000;
        if (parts[1].startsWith("million")) return num * 1000000;
        if (parts[1].startsWith("billion")) return num * 1000000000;
      }
    }
    const parsed = parseFloat(n);
    return isNaN(parsed) ? null : parsed;
  };

  const sNum = toNumber(s);
  const cNum = toNumber(c);
  if (sNum !== null && cNum !== null && sNum === cNum) return true;

  const sDigits = s.replace(/\D/g, "");
  const cDigits = c.replace(/\D/g, "");
  if (sDigits.length > 0 && cDigits.length > 0 && sDigits === cDigits) return true;

  if (s.length < 20 && c.length < 20) {
    const dist = levenshtein(s, c);
    const maxLen = Math.max(s.length, c.length);
    if (maxLen > 0 && dist / maxLen <= 0.25) return true;
  }

  return false;
}

export function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

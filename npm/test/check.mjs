export function check(samples, reference) {
  const [id, size, sum] = reference.split(" ").map(Number)
  let hash = 2166136261
  for (const s of samples) {
    hash = Math.imul(hash ^ (s & 255), 16777619)
    hash = Math.imul(hash ^ (s >>> 8 & 255), 16777619)
  }
  if (samples.length !== size || (hash >>> 0) !== sum) {
    throw new Error("Line " + id + " got " + samples.length + " " + (hash >>> 0) + ", expected " + reference)
  }
}
export async function proof(say, lines, expected) {
  if (lines.length !== 50 || expected.length !== 50) throw new Error("Missing fixtures")
  for (let i = 0; i < lines.length; i++) check(await say(lines[i]), expected[i])
  return "50/50"
}

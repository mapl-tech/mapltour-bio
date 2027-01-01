/**
 * The year beside © in the footer (owner, Jan 1 2027: "add it", to match
 * mapltours.com). Never typed: it is Jamaica's year (UTC-5 all year, no
 * daylight saving), so it turns at midnight in Montego Bay.
 *
 * The page is exported once at build time, so the footer starts from the
 * build's year (MAPL_BUILD_YEAR, set in next.config.ts and inlined the same
 * into the HTML and the browser's code, so the two agree and React sees no
 * mismatch), then moves to today's year in the browser: a page built in
 * December says the new year on January 1 with no deploy.
 */
const JAMAICA_OFFSET_MS = 5 * 60 * 60 * 1000

export function copyrightYear(now: number = Date.now()): number {
  return new Date(now - JAMAICA_OFFSET_MS).getUTCFullYear()
}

export function buildYear(): number {
  const built = Number(process.env.MAPL_BUILD_YEAR)
  return Number.isInteger(built) && built > 2000 ? built : copyrightYear()
}

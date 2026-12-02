// From 1 December to 6 January, Epiphany, both included: the mascot
// wears a Santa hat. In the local time of the tablet
export function isChristmasTime(date: Date) {
  const month = date.getMonth()
  return month === 11 || (month === 0 && date.getDate() <= 6)
}

export function parseExpiresInToSeconds(expiresIn: string): number {
  const unit  = expiresIn.slice(-1);
  const value = parseInt(expiresIn.slice(0, -1), 10);
  switch (unit) {
    case 's': return value;
    case 'm': return value * 60;
    case 'h': return value * 60 * 60;
    case 'd': return value * 24 * 60 * 60;
    default:  return 300;
  }
}

export function addSecondsToNow(seconds: number): Date {
  const date = new Date();
  date.setSeconds(date.getSeconds() + seconds);
  return date;
}

export function expiresInToDate(expiresIn: string): Date {
  return addSecondsToNow(parseExpiresInToSeconds(expiresIn));
}

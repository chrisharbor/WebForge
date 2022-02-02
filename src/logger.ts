const prefix = '[NightShift]';

export function info(message: string): void {
  console.log(`${prefix} ${message}`);
}

export function warn(message: string): void {
  console.warn(`${prefix} ${message}`);
}

export function error(message: string): void {
  console.error(`${prefix} ${message}`);
}

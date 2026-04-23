export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function simulatedLatency(): Promise<void> {
  const jitter = Math.floor(Math.random() * 200);
  return delay(200 + jitter);
}

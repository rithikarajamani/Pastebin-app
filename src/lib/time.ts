export function getCurrentTime(headers?: Headers): number {
  const isTestMode = process.env.TEST_MODE === '1';
  
  if (isTestMode && headers) {
    const testNow = headers.get('x-test-now-ms');
    if (testNow) {
      const parsed = parseInt(testNow, 10);
      if (!isNaN(parsed)) {
        return parsed;
      }
    }
  }
  
  return Date.now();
}

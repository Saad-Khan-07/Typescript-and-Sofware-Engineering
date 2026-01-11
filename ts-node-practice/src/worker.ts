import { parentPort, workerData } from "worker_threads";

// CPU-intensive task that would normally block the event loop
const runHeavyLoop = (iterations: number) => {
  let count = 0;
  for (let i = 0; i < iterations; i++) {
    count++;
  }
  return count;
};

const result = runHeavyLoop(workerData.iterations);

// Send data back to the main thread in app.ts
parentPort?.postMessage(result);
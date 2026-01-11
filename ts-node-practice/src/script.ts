import express, { Application, Request, Response } from "express";
import { Worker } from "worker_threads";
import path from "path";

export const app: Application = express();

// --- 1. PROMISE FOUNDATION ---
// Helper that returns a Promise (Simulates a database delay)
const getDbStatus = (): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Database Connected ✅"), 1000);
  });
};

app.get("/", (req: Request, res: Response) => {
  res.send("WELCOME!");
});

// --- 2. ASYNC/AWAIT & CONCURRENCY ---
app.get("/status", async (req: Request, res: Response) => {
  try {
    // Sequential await (Wait for DB)
    const dbStatus = await getDbStatus();

    // Parallel Concurrency (Fetch two things at once on the SAME thread)
    // Both timers start together, total wait is only 2s, not 4s.
    const [auth, logs] = await Promise.all([
      new Promise((res) => setTimeout(() => res("Auth System Up"), 2000)),
      new Promise((res) => setTimeout(() => res("Logs System Up"), 2000)),
    ]);

    res.json({ dbStatus, systems: [auth, logs] });
  } catch (error) {
    res.status(500).json({ error: "System check failed" });
  }
});

// --- 3. PARALLELISM (Worker Threads) ---
app.get("/compute", (req: Request, res: Response) => {
  // Offload heavy math to a DIFFERENT CPU core (Parallelism)
  // This keeps the main thread free to handle other requests
  const worker = new Worker(path.resolve(__dirname, "worker.ts"), {
    workerData: { iterations: 5_000_000_000 },
  });

  worker.on("message", (result) => {
    res.json({ message: "Heavy task finished", result });
  });

  worker.on("error", (err: Error) => res.status(500).send(err.message));
});

// 1. A "Mock" database function that returns a Promise
const findUserById = (id: string): Promise<{ name: string }> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === "123") {
        resolve({ name: "Saad" });
      } else {
        reject("User not found in database");
      }
    }, 1500); // Simulates network delay
  });
};

// 2. The Route
app.get("/user/:id", async (req: Request, res: Response) => {
  try {
    // Execution PAUSES here for 1.5 seconds
    const user = await findUserById(req.params.id);

    // This line only runs AFTER the promise above resolves successfully
    res.json({ success: true, data: user });

  } catch (error) {
    // If the promise is REJECTED, execution jumps here immediately
    res.status(404).json({ success: false, message: error });
  }
});
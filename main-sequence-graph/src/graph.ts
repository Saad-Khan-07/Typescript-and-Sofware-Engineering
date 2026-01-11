import { Chart } from "chart.js/auto";
import { createCanvas } from "canvas";
import fs from "node:fs";
import { MetricPoint } from "./analyzer.ts";

export function drawMainSequence(points: MetricPoint[]) {
  const width = 800;
  const height = 800;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext("2d");

  new Chart(ctx as any, {
    type: "scatter",
    data: {
      datasets: [
        {
          label: "Modules",
          data: points.map(p => ({ x: p.I, y: p.A })),
          pointRadius: 5
        },
        {
          label: "Main Sequence (A + I = 1)",
          type: "line",
          data: [
            { x: 0, y: 1 },
            { x: 1, y: 0 }
          ],
          borderDash: [5, 5]
        }
      ]
    },
    options: {
      scales: {
        x: {
          min: 0,
          max: 1,
          title: { display: true, text: "Instability (I)" }
        },
        y: {
          min: 0,
          max: 1,
          title: { display: true, text: "Abstractness (A)" }
        }
      }
    }
  });

  fs.writeFileSync(
    "main-sequence.png",
    canvas.toBuffer("image/png")
  );
}

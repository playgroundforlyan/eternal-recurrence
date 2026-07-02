import "./style.css";
import { registerSW } from "virtual:pwa-register";
import {
  type Answer,
  exportLog,
  importLog,
  ImportError,
  loadLog,
  setToday,
} from "./storage";
import { render, type Handlers } from "./ui";

const root = document.getElementById("app");
if (!root) throw new Error("Missing #app root element");

let log = loadLog();

const handlers: Handlers = {
  onAnswer(answer: Answer) {
    log = setToday(answer);
    draw();
  },
  onExport() {
    const { filename, json } = exportLog();
    downloadFile(filename, json);
  },
  onImport() {
    pickFile((text) => {
      if (!confirm("Importing will replace your current data. Continue?")) return;
      try {
        log = importLog(text);
        draw();
      } catch (err) {
        alert(err instanceof ImportError ? err.message : "Import failed.");
      }
    });
  },
};

function draw(): void {
  render(root!, log, handlers);
}

draw();

// If the app was left open past midnight, re-read so a new day shows the
// question again (and yesterday's answer becomes immutable history).
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    log = loadLog();
    draw();
  }
});

// PWA: keep the app fresh; apply updates on next load automatically.
registerSW({ immediate: true });

function downloadFile(filename: string, contents: string): void {
  const blob = new Blob([contents], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function pickFile(onText: (text: string) => void): void {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "application/json,.json";
  input.addEventListener("change", async () => {
    const file = input.files?.[0];
    if (file) onText(await file.text());
  });
  input.click();
}

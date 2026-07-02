import { type Answer, type AnswerLog, counts, getToday } from "./storage";

export interface Handlers {
  onAnswer: (answer: Answer) => void;
  onExport: () => void;
  onImport: () => void;
}

const QUESTION = "Would you relive today?";

/** Render the entire (single-screen) app into `root`. */
export function render(root: HTMLElement, log: AnswerLog, handlers: Handlers): void {
  const today = getToday(log);
  const screen = el("section", "screen");

  screen.append(el("h1", "question", QUESTION));
  screen.append(choices(today, handlers.onAnswer));
  screen.append(status(today));
  screen.append(footer(log, handlers));

  root.replaceChildren(screen);
}

function choices(current: Answer | undefined, onAnswer: (a: Answer) => void): HTMLElement {
  const row = el("div", "choices");
  row.append(
    choiceButton("Yes", "yes", current, onAnswer),
    choiceButton("No", "no", current, onAnswer),
  );
  return row;
}

function choiceButton(
  label: string,
  value: Answer,
  current: Answer | undefined,
  onAnswer: (a: Answer) => void,
): HTMLButtonElement {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "choice";
  b.textContent = label;
  const selected = current === value;
  b.classList.toggle("selected", selected);
  b.setAttribute("aria-pressed", String(selected));
  b.addEventListener("click", () => onAnswer(value));
  return b;
}

function status(today: Answer | undefined): HTMLElement {
  const p = el("p", "status");
  // Non-breaking space keeps the layout from jumping before the first answer.
  p.textContent = today
    ? "Answered for today. You can change your mind until midnight."
    : " ";
  return p;
}

function footer(log: AnswerLog, h: Handlers): HTMLElement {
  const f = el("footer", "footer");

  const c = counts(log);
  if (c.total > 0) {
    f.append(el("span", "count", `${c.yes} of ${c.total} days you'd relive`));
  }

  const actions = el("div", "actions");
  actions.append(link("Export", h.onExport), link("Import", h.onImport));
  f.append(actions);

  return f;
}

function link(label: string, onClick: () => void): HTMLButtonElement {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "link";
  b.textContent = label;
  b.addEventListener("click", onClick);
  return b;
}

function el(tag: string, className: string, text?: string): HTMLElement {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

import { createElement as h } from "react";
import { useSignal } from "nitro-js/state";

const starterTasks = [
  { id: 1, title: "Sketch the first screen", done: true },
  { id: 2, title: "Build a tiny task board", done: false },
  { id: 3, title: "Share it with the team", done: false },
];

const today = new Date().toLocaleDateString("en", {
  weekday: "long",
  month: "long",
  day: "numeric",
}).toUpperCase();

export default function HomePage() {
  const tasks = useSignal(starterTasks);
  const draft = useSignal("");
  const completedCount = tasks().filter((task) => task.done).length;

  function addTask(event) {
    event.preventDefault();
    const title = draft().trim();

    if (!title) return;

    tasks((current) => [...current, { id: Date.now(), title, done: false }]);
    draft("");
  }

  function toggleTask(id) {
    tasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  return h(
    "main",
    { className: "shell" },
    h(
      "header",
      { className: "topbar" },
      h(
        "a",
        { className: "wordmark", href: "/", "aria-label": "Fieldnotes home" },
        h("span", { className: "mark" }, "f."),
        "fieldnotes",
      ),
      h("span", { className: "topbar-note" }, "A little space to get things done"),
    ),
    h(
      "section",
      { className: "board", "aria-labelledby": "board-title" },
      h(
        "div",
        { className: "board-heading" },
        h(
          "div",
          null,
          h("p", { className: "eyebrow" }, today),
          h("h1", { id: "board-title" }, "Make room for good work."),
          h("p", { className: "subtitle" }, "A simple list for the things you want to move forward."),
        ),
        h(
          "div",
          { className: "progress", "aria-label": `${completedCount} of ${tasks().length} done` },
          h("span", { className: "progress-number" }, completedCount),
          h("span", { className: "progress-label" }, `of ${tasks().length} done`),
        ),
      ),
      h(
        "form",
        { className: "new-task", onSubmit: addTask },
        h("label", { className: "sr-only", htmlFor: "task-title" }, "Add a task"),
        h("input", {
          id: "task-title",
          autoComplete: "off",
          placeholder: "What needs your attention?",
          value: draft(),
          onChange: (event) => draft(event.target.value),
        }),
        h(
          "button",
          { type: "submit" },
          "Add task ",
          h("span", { "aria-hidden": true }, "↗"),
        ),
      ),
      h(
        "ul",
        { className: "task-list" },
        tasks().map((task) =>
          h(
            "li",
            { className: `task${task.done ? " is-done" : ""}`, key: task.id },
            h(
              "button",
              {
                className: "check",
                type: "button",
                "aria-label": `${task.done ? "Mark incomplete" : "Complete"}: ${task.title}`,
                "aria-pressed": task.done,
                onClick: () => toggleTask(task.id),
              },
              task.done && h("span", { "aria-hidden": true }, "✓"),
            ),
            h("span", { className: "task-title" }, task.title),
            h("span", { className: "task-arrow", "aria-hidden": true }, "↗"),
          ),
        ),
      ),
      h(
        "footer",
        { className: "board-footer" },
        h("span", null, "Small steps count."),
        h(
          "span",
          null,
          "Built with Nitro.js ",
          h("span", { className: "sparkle", "aria-hidden": true }, "✳"),
        ),
      ),
    ),
    h(
      "p",
      { className: "demo-caption" },
      "Try adding a task or checking one off — the UI updates through Nitro’s ",
      h("code", null, "useSignal"),
      " state hook.",
    ),
  );
}

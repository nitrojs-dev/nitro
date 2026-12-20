import { useSignal } from "nitro-js/state";
import type { FormEvent } from "react";

interface Task {
  id: number;
  title: string;
  done: boolean;
}

const starterTasks: Task[] = [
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

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = draft().trim();

    if (!title) return;

    tasks((current) => [...current, { id: Date.now(), title, done: false }]);
    draft("");
  }

  function toggleTask(id: number) {
    tasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a className="wordmark" href="/" aria-label="Fieldnotes home">
          <span className="mark">f.</span>
          fieldnotes
        </a>
        <span className="topbar-note">A little space to get things done</span>
      </header>

      <section className="board" aria-labelledby="board-title">
        <div className="board-heading">
          <div>
            <p className="eyebrow">{today}</p>
            <h1 id="board-title">Make room for good work.</h1>
            <p className="subtitle">
              A simple list for the things you want to move forward.
            </p>
          </div>
          <div
            className="progress"
            aria-label={`${completedCount} of ${tasks().length} done`}
          >
            <span className="progress-number">{completedCount}</span>
            <span className="progress-label">of {tasks().length} done</span>
          </div>
        </div>

        <form className="new-task" onSubmit={addTask}>
          <label className="sr-only" htmlFor="task-title">
            Add a task
          </label>
          <input
            id="task-title"
            autoComplete="off"
            placeholder="What needs your attention?"
            value={draft()}
            onChange={(event) => draft(event.target.value)}
          />
          <button type="submit">
            Add task <span aria-hidden="true">↗</span>
          </button>
        </form>

        <ul className="task-list">
          {tasks().map((task) => (
            <li
              className={`task${task.done ? " is-done" : ""}`}
              key={task.id}
            >
              <button
                className="check"
                type="button"
                aria-label={`${task.done ? "Mark incomplete" : "Complete"}: ${task.title}`}
                aria-pressed={task.done}
                onClick={() => toggleTask(task.id)}
              >
                {task.done && <span aria-hidden="true">✓</span>}
              </button>
              <span className="task-title">{task.title}</span>
              <span className="task-arrow" aria-hidden="true">
                ↗
              </span>
            </li>
          ))}
        </ul>

        <footer className="board-footer">
          <span>Small steps count.</span>
          <span>
            Built with Nitro.js{" "}
            <span className="sparkle" aria-hidden="true">
              ✳
            </span>
          </span>
        </footer>
      </section>

      <p className="demo-caption">
        Try adding a task or checking one off — the UI updates through Nitro’s
        <code> useSignal</code> state hook.
      </p>
    </main>
  );
}

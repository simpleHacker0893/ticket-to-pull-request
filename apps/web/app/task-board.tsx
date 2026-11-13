"use client";

import { type FormEvent, useCallback, useEffect, useState } from "react";

type Priority = "low" | "medium" | "high";

interface Task {
  id: string;
  title: string;
  priority: Priority;
  done: boolean;
}

const PRIORITIES: Priority[] = ["high", "medium", "low"];

export function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  const load = useCallback(async () => {
    try {
      const res = await fetch("/api/tasks");
      if (!res.ok) throw new Error(`GET /tasks returned ${res.status}`);
      setTasks(await res.json());
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) return;
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, priority }),
    });
    if (!res.ok) return setStatus("error");
    setTitle("");
    await load();
  }

  async function toggle(id: string) {
    const res = await fetch(`/api/tasks/${id}/toggle`, { method: "PATCH" });
    if (!res.ok) return setStatus("error");
    await load();
  }

  return (
    <section aria-labelledby="tasks-heading">
      <form className="add-form" onSubmit={addTask}>
        <label>
          <span>New task</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs doing?"
            maxLength={120}
          />
        </label>
        <label>
          <span>Priority</span>
          <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
        <button type="submit">Add task</button>
      </form>

      <h2 id="tasks-heading">Tasks</h2>

      {status === "loading" && <p role="status">Loading tasks…</p>}
      {status === "error" && (
        <p role="alert">Could not reach the API. Is it running on port 3001?</p>
      )}
      {status === "ready" && tasks.length === 0 && <p>No tasks yet. Add the first one above.</p>}

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.done ? "task done" : "task"}>
            <label>
              <input type="checkbox" checked={task.done} onChange={() => toggle(task.id)} />
              <span className="task-title">{task.title}</span>
            </label>
            <span className={`badge badge-${task.priority}`}>{task.priority}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

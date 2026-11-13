// Task domain: the store sits behind a small interface so routes never touch the array.

export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  done: boolean;
  createdAt: string;
}

export interface NewTask {
  title: string;
  priority?: Priority;
}

export interface TaskStore {
  list(): Task[];
  add(input: NewTask): Task;
  toggle(id: string): Task | undefined;
}

export function createTaskStore(seed: NewTask[] = []): TaskStore {
  const tasks: Task[] = [];
  let nextId = 1;

  const add = (input: NewTask): Task => {
    const task: Task = {
      id: String(nextId++),
      title: input.title.trim(),
      priority: input.priority ?? "medium",
      done: false,
      createdAt: new Date().toISOString(),
    };
    tasks.push(task);
    return task;
  };

  seed.forEach(add);

  return {
    list: () => [...tasks],
    add,
    toggle: (id) => {
      const task = tasks.find((t) => t.id === id);
      if (task) task.done = !task.done;
      return task;
    },
  };
}

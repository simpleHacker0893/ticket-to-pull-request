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
  list(): Promise<Task[]>;
  add(input: NewTask): Promise<Task>;
  toggle(id: string): Promise<Task | undefined>;
}

export function createTaskStore(seed: NewTask[] = []): TaskStore {
  const tasks: Task[] = [];
  let nextId = 1;

  const addTask = (input: NewTask): Task => {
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

  seed.forEach(addTask);

  return {
    list: async () => [...tasks],
    add: async (input) => addTask(input),
    toggle: async (id) => {
      const task = tasks.find((t) => t.id === id);
      if (task) task.done = !task.done;
      return task;
    },
  };
}

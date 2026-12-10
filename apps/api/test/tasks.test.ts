import { describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";
import { createTaskStore } from "../src/tasks.js";

function appWith(seed: Parameters<typeof createTaskStore>[0] = []) {
  return buildApp({ store: createTaskStore(seed) });
}

describe("createTaskStore", () => {
  it("returns promises from every method", async () => {
    const store = createTaskStore([{ title: "seeded" }]);

    await expect(store.list()).resolves.toHaveLength(1);
    await expect(store.add({ title: "added" })).resolves.toMatchObject({ title: "added" });
    await expect(store.toggle("1")).resolves.toMatchObject({ done: true });
  });
});

describe("GET /health", () => {
  it("reports ok", async () => {
    const res = await appWith().inject({ method: "GET", url: "/health" });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ status: "ok" });
  });
});

describe("GET /tasks", () => {
  it("returns an empty list for an empty store", async () => {
    const res = await appWith().inject({ method: "GET", url: "/tasks" });
    expect(res.json()).toEqual([]);
  });

  it("returns seeded tasks in insertion order", async () => {
    const res = await appWith([{ title: "first" }, { title: "second" }]).inject({
      method: "GET",
      url: "/tasks",
    });
    expect(res.json().map((t: { title: string }) => t.title)).toEqual(["first", "second"]);
  });
});

describe("POST /tasks", () => {
  it("creates a task with medium priority by default", async () => {
    const app = appWith();
    const res = await app.inject({ method: "POST", url: "/tasks", payload: { title: "Ship it" } });
    expect(res.statusCode).toBe(201);
    expect(res.json()).toMatchObject({ title: "Ship it", priority: "medium", done: false });

    const list = await app.inject({ method: "GET", url: "/tasks" });
    expect(list.json()).toHaveLength(1);
  });

  it("keeps the priority it was given and trims the title", async () => {
    const res = await appWith().inject({
      method: "POST",
      url: "/tasks",
      payload: { title: "  Fix login  ", priority: "high" },
    });
    expect(res.json()).toMatchObject({ title: "Fix login", priority: "high" });
  });

  it.each([
    ["a missing title", {}],
    ["a blank title", { title: "   " }],
    ["an unknown priority", { title: "x", priority: "urgent" }],
  ])("rejects %s with 400", async (_label, payload) => {
    const res = await appWith().inject({ method: "POST", url: "/tasks", payload });
    expect(res.statusCode).toBe(400);
  });
});

describe("POST /tasks with unknown fields", () => {
  // Fastify's default Ajv setup strips additional properties rather than rejecting them.
  it("drops fields that are not in the schema", async () => {
    const res = await appWith().inject({
      method: "POST",
      url: "/tasks",
      payload: { title: "x", owner: "sam" },
    });
    expect(res.statusCode).toBe(201);
    expect(res.json()).not.toHaveProperty("owner");
  });
});

describe("PATCH /tasks/:id/toggle", () => {
  it("flips done and flips it back", async () => {
    const app = appWith([{ title: "toggle me" }]);
    const on = await app.inject({ method: "PATCH", url: "/tasks/1/toggle" });
    expect(on.json().done).toBe(true);
    const off = await app.inject({ method: "PATCH", url: "/tasks/1/toggle" });
    expect(off.json().done).toBe(false);
  });

  it("returns 404 for an unknown id", async () => {
    const res = await appWith().inject({ method: "PATCH", url: "/tasks/999/toggle" });
    expect(res.statusCode).toBe(404);
    expect(res.json()).toEqual({ error: "Task not found" });
  });
});

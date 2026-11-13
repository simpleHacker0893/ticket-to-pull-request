import { buildApp } from "./app.js";
import { createTaskStore } from "./tasks.js";

const port = Number(process.env.API_PORT ?? 3001);

const store = createTaskStore([
  { title: "Connect Jira through MCP", priority: "high" },
  { title: "Write the path-scoped rules", priority: "medium" },
  { title: "Record a Playwright check", priority: "low" },
]);

const app = buildApp({ store, logger: true });

app.listen({ port, host: "0.0.0.0" }).catch((error) => {
  app.log.error(error);
  process.exit(1);
});

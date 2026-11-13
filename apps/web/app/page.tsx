import { TaskBoard } from "./task-board";

export default function HomePage() {
  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">Sprint board</p>
        <h1>Team Tasks</h1>
      </header>
      <TaskBoard />
    </main>
  );
}

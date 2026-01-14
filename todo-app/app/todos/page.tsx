import TodoListClient from "../components/todo/TodoListClient";

export default function TodosPage() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-text p-6 pt-24">
      <div className="mx-auto w-full max-w-4xl">
        <TodoListClient />
      </div>
    </div>
  );
}

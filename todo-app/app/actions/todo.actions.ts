"use server";

import { auth } from "../lib/auth";
import { addTodo, deleteTodo, toggleTodo } from "../lib/todos";
import { connectDB } from "../lib/mongodb";
import { Todo } from "../model/Todo";

const PAGE_SIZE = 20;

export async function addTodoAction(text: string) {
  const session = await auth();
  if (!session?.user?.id) return;
  return await addTodo(text, session.user.id);
}

export async function deleteTodoAction(id: string) {
  const session = await auth();
  if (!session?.user?.id) return;
  await deleteTodo(id, session.user.id);
}

export async function toggleTodoAction(id: string) {
  const session = await auth();
  if (!session?.user?.id) return;
  await toggleTodo(id, session.user.id);
}

export async function getInitialTodo() {
  await connectDB();
  const docs = Todo.find().sort({ createdAt: -1 }).limit(PAGE_SIZE).lean();

  return (await docs).map((doc) => ({
    id: doc._id.toString(),
    text: doc.text,
    userID: doc.userID,
    completed: doc.completed,
    createdAt: doc.createdAt.toISOString(),
  }));
}

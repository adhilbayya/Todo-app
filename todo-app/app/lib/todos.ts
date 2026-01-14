"use server";

import { Todo } from "../model/Todo";
import { Todo as TodoType } from "../types/todo";
import { connectDB } from "./mongodb";

const PAGE_SIZE = 20;

export async function getTodos(userID: string): Promise<TodoType[]> {
  await connectDB();

  const todos = await Todo.find({ userID })
    .sort({ _id: -1 })
    .limit(PAGE_SIZE)
    .lean();

  return todos.map((todo) => ({
    id: todo._id.toString(),
    text: todo.text,
    userID: todo.userID,
    completed: todo.completed,
    createdAt: todo.createdAt.toISOString(),
  }));
}

export async function getMoreTodos(
  userID: string,
  afterID: string
): Promise<TodoType[]> {
  await connectDB();
  const query = { userID, ...(afterID && { _id: { $lt: afterID } }) };

  const todos = await Todo.find(query)
    .sort({ _id: -1 })
    .limit(PAGE_SIZE)
    .lean();

  return todos.map((todo) => ({
    id: todo._id.toString(),
    text: todo.text,
    userID: todo.userID,
    completed: todo.completed,
    createdAt: todo.createdAt.toISOString(),
  }));
}

export async function addTodo(text: string, userID: string) {
  await connectDB();
  const todo = await Todo.create({ text, userID });
  return {
    id: todo._id.toString(),
    text: todo.text,
    userID: todo.userID,
    completed: todo.completed,
    createdAt: todo.createdAt.toISOString(),
  };
}

export async function deleteTodo(id: string, userID: string) {
  await connectDB();
  await Todo.deleteOne({ _id: id, userID });
}

export async function toggleTodo(id: string, userID: string) {
  await connectDB();

  const todo = await Todo.findOne({ _id: id, userID });
  if (!todo) return;
  todo.completed = !todo.completed;
  await todo.save();
}

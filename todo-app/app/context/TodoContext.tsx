"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { Todo } from "../types/todo";
import {
  addTodoAction,
  deleteTodoAction,
  toggleTodoAction,
} from "../actions/todo.actions";
import { getMoreTodos } from "../lib/todos";

type ModalType = "todo" | "project" | null;

type TodoContextType = {
  todos: Todo[];
  hasMore: boolean;
  isLoading: boolean;
  activeModal: ModalType;
  openModal: (type: ModalType) => void;
  closeModal: () => void;
  addTodo: (text: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  toggleTodo: (id: string) => Promise<void>;
  loadMore: () => Promise<void>;
};

const TodoContext = createContext<TodoContextType | null>(null);

const PAGE_SIZE = 20;

export function TodoProvider({
  children,
  initialTodos,
  userID,
}: {
  children: React.ReactNode;
  initialTodos: Todo[];
  userID: string;
}) {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [hasMore, setHasMore] = useState(initialTodos.length === PAGE_SIZE);
  const [isLoading, setIsLoading] = useState(false);

  const addTodo = async (text: string) => {
    const tempId = Date.now().toString();
    const newTodo: Todo = {
      id: tempId,
      text,
      completed: false,
      userID,
      createdAt: new Date().toISOString(),
    };

    setTodos((prev) => [newTodo, ...prev]);

    try {
      const addedTodo = await addTodoAction(text);
      if (addedTodo) {
        setTodos((prev) => prev.map((t) => (t.id === tempId ? addedTodo : t)));
      }
    } catch (error) {
      console.error("Failed to add todo", error);
      setTodos((prev) => prev.filter((t) => t.id !== tempId));
    }
  };

  const deleteTodo = async (id: string) => {
    const prevTodos = [...todos];
    setTodos((prev) => prev.filter((t) => t.id !== id));

    try {
      await deleteTodoAction(id);
    } catch (error) {
      console.error("Failed to delete todo", error);
      setTodos(prevTodos);
    }
  };

  const toggleTodo = async (id: string) => {
    const prevTodos = [...todos];
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

    try {
      await toggleTodoAction(id);
    } catch (error) {
      console.error("Failed to toggle todo", error);
      setTodos(prevTodos);
    }
  };

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    try {
      const lastTodo = todos[todos.length - 1];
      const newTodos = await getMoreTodos(userID, lastTodo?.id);

      if (newTodos.length < PAGE_SIZE) setHasMore(false);

      setTodos((prev) => {
        const existingIds = new Set(prev.map((t) => t.id));
        const uniqueNewTodos = newTodos.filter((t) => !existingIds.has(t.id));
        return [...prev, ...uniqueNewTodos];
      });
    } catch (error) {
      console.error("Failed to load more todos:", error);
    } finally {
      setIsLoading(false);
    }
  }, [todos, userID, isLoading, hasMore]);

  return (
    <TodoContext.Provider
      value={{
        todos,
        hasMore,
        isLoading,
        activeModal,
        openModal: (type: ModalType) => setActiveModal(type),
        closeModal: () => setActiveModal(null),
        addTodo,
        deleteTodo,
        toggleTodo,
        loadMore,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export const useTodos = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos must be used inside the TodoProvider");
  }
  return context;
};

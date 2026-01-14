"use client";

import { useCallback, useRef } from "react";
import TodoItem from "./TodoItem";
import { useTodos } from "@/app/context/TodoContext";

export default function TodoListClient() {
  const { todos, isLoading, hasMore, loadMore, toggleTodo, deleteTodo } =
    useTodos();
  const observer = useRef<IntersectionObserver | null>(null);

  const lastTodoRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (isLoading) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadMore();
        }
      });

      if (node) observer.current.observe(node);
    },
    [isLoading, hasMore, loadMore]
  );

  if (todos.length === 0) {
    return (
      <p className="flex flex-1 h-[calc(100vh-100px)] text-brand-text-secondary justify-center items-center text-center">
        No todos yet
      </p>
    );
  }

  return (
    <ul className="space-y-4 w-full">
      {todos.map((todo, index) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          ref={index === todos.length - 1 ? lastTodoRef : null}
          onToggle={() => toggleTodo(todo.id)}
          onDelete={() => deleteTodo(todo.id)}
        />
      ))}
      {isLoading && (
        <li className="text-center py-4">
          <span className="text-brand-text-secondary">Loading more...</span>
        </li>
      )}
      {!hasMore && todos.length > 0 && (
        <li className="text-center py-4">
          <span className="text-brand-text-blurry">No more todos</span>
        </li>
      )}
    </ul>
  );
}

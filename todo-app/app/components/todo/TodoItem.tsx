"use client";
import { Trash } from "lucide-react";
import { Todo } from "@/app/types/todo";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Item } from "@/components/ui/item";
import { forwardRef, useState } from "react";

interface TodoItemProps {
  todo: Todo;
  onToggle: () => void;
  onDelete: () => void;
}

const TodoItem = forwardRef<HTMLDivElement, TodoItemProps>(
  ({ todo, onToggle, onDelete }, ref) => {
    return (
      <Item
        ref={ref}
        className="justify-between bg-brand-surface hover:shadow dark:hover:outline-amber-50 has-aria-checked:border-green-600 has-aria-checked:bg-brand-surface w-full"
      >
        <div className="flex flex-1 w-full items-center has-aria-checked:line-through">
          <Checkbox
            checked={todo.completed}
            onCheckedChange={onToggle}
            className="data-[state=checked]:border-green-600 data-[state=checked]:bg-green-600 data-[state=checked]:text-white dark:data-[state=checked]:border-green-700 dark:data-[state=checked]:bg-green-700"
          />
          <span className="mx-2 flex-1 cursor-pointer">Hello: {todo.text}</span>
        </div>

        <Button
          variant="outline"
          size="icon-sm"
          onClick={onDelete}
          className="text-red-400 bg-brand-surface hover:bg-brand-accent"
        >
          <Trash />
        </Button>
      </Item>
    );
  }
);

TodoItem.displayName = "TodoItem";
export default TodoItem;

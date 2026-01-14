"use client";
import { useTodos } from "@/app/context/TodoContext";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SidebarMenuButton } from "@/components/ui/sidebar";

export default function TodoModal() {
  const [text, setText] = useState("");
  const { activeModal, openModal, closeModal, addTodo } = useTodos();

  return (
    <>
      <SidebarMenuButton
        className="bg-brand-bg text-brand-text"
        onClick={() => openModal("todo")}
      >
        <Plus className="w-4" />
        <span className="">Add Todo</span>
      </SidebarMenuButton>
      {activeModal === "todo" && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-100">
          <Card className="bg-brand-surface text-brand-text w-1/3">
            <CardHeader>
              <CardTitle className="text-2xl">Add Todo</CardTitle>
              <CardDescription>
                Add your todo&apos;s on what you are planning
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Input
                autoFocus
                className="mb-4"
                type="text"
                placeholder="Enter todo"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button
                className="bg-brand-bg text-brand-text"
                onClick={closeModal}
                variant="outline"
              >
                Cancel
              </Button>
              <Button
                className="bg-brand-bg text-brand-text"
                onClick={async () => {
                  await addTodo(text);
                  setText("");
                  closeModal();
                }}
                variant="outline"
              >
                Add
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}
    </>
  );
}

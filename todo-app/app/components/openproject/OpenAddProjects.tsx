"use client";
import { handleCreateProject } from "@/app/actions/project.actions";
import { useTodos } from "@/app/context/TodoContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import { FilePlus } from "lucide-react";
import { useState } from "react";

export default function OpenAddProjects() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [description, setDescription] = useState("");
  const { activeModal, openModal, closeModal } = useTodos();

  const handleSubmit = async () => {
    const result = await handleCreateProject(name, description, status);
    if (result.success) {
      setName("");
      setStatus("");
      setDescription("");
      closeModal();
    } else {
      alert(result.error);
    }
  };

  return (
    <>
      <SidebarMenuButton
        className=" bg-brand-bg text-brand-text"
        onClick={() => openModal("project")}
      >
        <FilePlus className="w-4" />
        <span className="">Add Project</span>
      </SidebarMenuButton>
      {activeModal === "project" && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-100">
          <Card className="bg-brand-bg">
            <CardHeader>
              <CardTitle className="text-2xl">Add Project</CardTitle>
              <CardDescription>
                Add your project detail to create one
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Input
                autoFocus
                className="mb-2"
                placeholder="Project name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Input
                className="mb-2"
                placeholder="Status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              />
              <Input
                className="mb-2"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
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
                onClick={handleSubmit}
                className="bg-brand-bg text-brand-text"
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

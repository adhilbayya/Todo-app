"use server";

import { revalidatePath } from "next/cache";
import { createProject, createUser } from "../lib/openprojects/openprojects";

export async function handleCreateUser(password?: string) {
  try {
    await createUser(password);
    revalidatePath("todos/project");
    return { success: true };
  } catch (error: unknown) {
    const errMessage =
      error instanceof Error ? error.message : "Unknown error occured";
    return { success: false, error: errMessage };
  }
}

export async function handleCreateProject(
  name: string,
  description: string,
  status: string
) {
  try {
    await createProject(name, description, status);
    revalidatePath("/todos/projects");
    return { success: true };
  } catch (error: unknown) {
    const errMessage =
      error instanceof Error ? error.message : "Unknown error occured";
    return { success: false, error: errMessage };
  }
}

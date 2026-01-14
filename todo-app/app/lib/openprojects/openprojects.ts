import { User } from "@/app/model/User";
import { auth } from "../auth";
import { connectDB } from "../mongodb";
import {
  checkOpenProjectUserExists,
  createProjectForUser,
  ensureUserExists,
  getProjectsForUser,
} from "./client";

import bcrypt from "bcrypt";

interface Project {
  id: number;
  name: string;
  status: string;
  description: { raw: string };
}

export async function getProjects() {
  const session = await auth();

  if (!session?.user?.email) {
    return { error: "Not authenticated", projects: [], projectCount: 0 };
  }

  try {
    const opUser = await checkOpenProjectUserExists(session.user.email);

    if (!opUser) {
      return {
        userNotCreated: true,
        projectCount: 0,
        projects: [],
      };
    }

    const projects = await getProjectsForUser(opUser.id);

    return {
      message: "Connection Successful!",
      projectCount: projects.length,
      projects: projects.map((project: Project) => ({
        id: project.id,
        name: project.name,
        status: project.status || "No status",
        description: project.description?.raw || "No description",
      })),
    };
  } catch (error: unknown) {
    console.error("OpenProject Service Error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    return {
      error: errorMessage || "Failed to fetch projects from OpenProject",
      details: String(error),
      projects: [],
      projectCount: 0,
    };
  }
}

export async function createProject(
  name: string,
  description: string,
  status: string
) {
  const session = await auth();
  if (!session?.user?.email) {
    throw new Error("User not authenticated");
  }

  const firstName = session.user.email.split("@")[0];
  const lastName = session.user.name?.split(" ")[1] || "User";

  const opUser = await ensureUserExists(
    session.user.email,
    firstName,
    lastName
  );

  const newProject = await createProjectForUser(
    name,
    opUser.id,
    description,
    status
  );
  return newProject;
}

export async function createUser(password?: string) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("User not authenticated");
  }

  if (password) {
    await connectDB();
    const user = await User.findOne({ email: session.user.email });

    if (!user) {
      throw new Error("User not found in database");
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      throw new Error("Incorrect password provided. Please try again.");
    }
  }

  const firstName =
    session.user.name?.split(" ")[0] || session.user.email.split("@")[0];
  const lastName = session.user.name?.split(" ")[1] || "User";

  return ensureUserExists(session.user.email, firstName, lastName, password);
}

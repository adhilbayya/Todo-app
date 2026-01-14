"use server";

import { connectDB } from "../lib/mongodb";
import bcrypt from "bcrypt";
import { User } from "../model/User";
import { redirect } from "next/navigation";
import { registerSchema } from "../lib/validation";
import { z } from "zod";

export async function registerAction(email: string, password: string) {
  try {
    const validatedData = registerSchema.parse({ email, password });
    await connectDB();

    const existingUser = await User.findOne({ email: validatedData.email });
    if (existingUser) {
      return { error: "User already exists" };
    }
    const hashedPassword = await bcrypt.hash(validatedData.password, 12);

    await User.create({
      email: validatedData.email,
      password: hashedPassword,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.issues[0]?.message };
    }
    return { error: "Registration failed" };
  }
  redirect("/login");
}

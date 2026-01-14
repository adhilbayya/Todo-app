"use client";

import { useState, useTransition } from "react";
import { registerAction } from "../actions/auth.actions";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    startTransition(async () => {
      const result = await registerAction(email, password);
      if (result?.error) {
        setError(result.error);
      }
    });
  }

  return (
    <div className="min-h-screen flex justify-center items-center">
      <Card className="bg-brand-surface text-brand-text w-">
        <CardHeader>
          <CardTitle>Create your account</CardTitle>{" "}
          <CardDescription>
            Enter your email below to create a new account
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && <p className="text-red-500 mb-3 text-sm">{error}</p>}

          <form id="signup-form" onSubmit={handleSubmit}>
            <Input
              type="email"
              placeholder="Email"
              className="mb-2"
              onChange={(e) => setEmail(e.target.value)}
            />

            <Input
              type="password"
              placeholder="Password"
              autoComplete="new-password"
              className="mb-2"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Input
              type="password"
              placeholder="Re-Enter Password"
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </form>
        </CardContent>
        <CardFooter className="flex flex-col">
          <Button
            type="submit"
            form="signup-form"
            onClick={() => registerAction(email, password)}
            className="bg-green-500 text-brand-text mb-2"
          >
            {isPending ? "Signing Up..." : "Sign Up"}
          </Button>
          <CardDescription className="text-xs">
            Already have an account?
            <span className="text-blue-500">
              <Link href="/login"> Login</Link>
            </span>
          </CardDescription>
        </CardFooter>
      </Card>
    </div>
  );
}

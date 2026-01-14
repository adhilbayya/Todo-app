"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const router = useRouter();

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    startTransition(async () => {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });
      if (res?.url) {
        router.push("/todos");
      } else {
        setError(res?.error || "Login failed");
      }
    });
  }

  return (
    <div className="min-h-screen flex justify-center items-center">
      <Card className="bg-brand-surface text-brand-text">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <p className="text-red-500 mb-3 text-sm">
              {error === "CredentialsSignin"
                ? "Invalid email or password. Please try again."
                : error}
            </p>
          )}
          <form id="login-form" onSubmit={handleLogin}>
            <Input
              className="mb-2"
              type="email"
              value={email}
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              type="password"
              autoComplete="new-password"
              value={password}
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </form>
        </CardContent>
        <CardFooter className="flex flex-col">
          <Button
            type="submit"
            form="login-form"
            className=" bg-blue-500 text-brand-text mb-2"
            disabled={isPending}
          >
            {isPending ? "Loading..." : "Login"}
          </Button>

          <CardDescription className="text-xs">
            Don&apos;t have an account?
            <span className="text-blue-500">
              <Link href="/signup"> Register</Link>
            </span>
          </CardDescription>
        </CardFooter>
      </Card>
    </div>
  );
}

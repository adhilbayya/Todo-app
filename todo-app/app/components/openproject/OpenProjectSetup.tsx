"use client";

import { handleCreateUser } from "@/app/actions/project.actions";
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
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export default function OpenProjectSetup() {
  const [isPending, startTransition] = useTransition();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const router = useRouter();

  const onCreateUser = () => {
    setError("");
    startTransition(async () => {
      const result = await handleCreateUser(password);
      if (!result.success && result.error) {
        setError(result.error);
      } else if (result.success) {
        router.refresh();
      }
    });
  };

  return (
    <Card className="mt-30 bg-brand-surface text-brand-text">
      <CardHeader>
        <CardTitle>OpenProject Integration</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="mb-2">
          Don&apos;t have a user account linked to this todo&apos;s account{" "}
          <br /> please enter your password to create an account
        </CardDescription>
        {error && (
          <p className="text-red-500 mb-3 text-sm font-medium">{error}</p>
        )}
        <div className="flex flex-col gap-4">
          <Input
            type="password"
            autoComplete="new-password"
            placeholder="Confirm your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            className="bg-brand-bg text-brand-text"
          />
        </div>
      </CardContent>

      <CardFooter className="justify-center">
        <Button
          onClick={onCreateUser}
          disabled={isPending}
          className={`mt-2 text-brand-text bg-brand-bg`}
        >
          {isPending ? "Creating user..." : "Create new user"}
        </Button>
      </CardFooter>
    </Card>
  );
}

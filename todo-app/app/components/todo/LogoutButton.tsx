"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LogoutButton() {
  const router = useRouter();
  const [showConfirm, setShowConfirm] = useState(false);

  async function confirmLogout() {
    await signOut({ redirect: false });
    router.push("/login");
  }

  return (
    <>
      <Button
        onClick={() => setShowConfirm(true)}
        className="bg-red-400 hover:bg-red-500"
      >
        Logout
      </Button>

      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="bg-brand-surface text-brand-text w-1/3">
            <CardHeader>
              <CardTitle>Confirm Logout</CardTitle>
              <CardDescription>Going to miss you</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Are you sure you want to log out?</p>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button
                onClick={() => setShowConfirm(false)}
                className="bg-brand-bg text-brand-text hover:bg-gray-400"
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  setShowConfirm(false);
                  confirmLogout();
                }}
                className="bg-red-400 hover:bg-red-600"
              >
                Logout
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}
    </>
  );
}

"use client";

import React from "react";
import { signIn, signOut, useSession } from "next-auth/react";
import Button from "../ui/Button";

export default function SignInButton() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <Button variant="outline" size="sm" disabled>
        Loading...
      </Button>
    );
  }

  if (session) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-sm text-primary hidden md:inline">
          {session.user?.email}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => signOut()}
          className="text-primary border-primary hover:bg-secondary-light"
        >
          Sign Out
        </Button>
      </div>
    );
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => signIn()}
      className="text-primary border-primary hover:bg-secondary-light"
    >
      Sign In
    </Button>
  );
}

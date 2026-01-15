"use client";

import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

interface SaveEventButtonProps {
  eventId: string;
}

export default function SaveEventButton({ eventId }: SaveEventButtonProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const [isSaved, setIsSaved] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (session) {
      checkSaved();
    } else {
      setIsLoading(false);
    }
  }, [session, eventId]);

  const checkSaved = async () => {
    try {
      const response = await fetch(`/api/saved-events?eventId=${eventId}`);
      const data = await response.json();
      setIsSaved(data.isSaved || false);
    } catch (error) {
      console.error("Error checking saved event:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    if (!session) {
      router.push("/auth/signin");
      return;
    }

    setIsSubmitting(true);
    try {
      if (isSaved) {
        // Remove from saved
        const response = await fetch(`/api/saved-events?eventId=${eventId}`, {
          method: "DELETE",
        });
        if (response.ok) {
          setIsSaved(false);
        }
      } else {
        // Save event
        const response = await fetch("/api/saved-events", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ eventId }),
        });
        if (response.ok) {
          setIsSaved(true);
        }
      }
    } catch (error) {
      console.error("Error updating saved event:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return null;
  }

  return (
    <button
      onClick={handleSave}
      disabled={isSubmitting}
      className={`p-2 rounded-md transition-colors ${
        isSaved
          ? "text-accent hover:bg-accent/10"
          : "text-secondary-light hover:bg-secondary-light/10"
      }`}
      aria-label={isSaved ? "Remove from saved" : "Save event"}
      title={isSaved ? "Remove from saved" : "Save event"}
    >
      <svg
        className={`w-6 h-6 ${isSaved ? "fill-current" : ""}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
        />
      </svg>
    </button>
  );
}

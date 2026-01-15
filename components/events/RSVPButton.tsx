"use client";

import React, { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Button from "../ui/Button";

interface RSVPButtonProps {
  eventId: string;
}

export default function RSVPButton({ eventId }: RSVPButtonProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const [hasRSVP, setHasRSVP] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (session) {
      checkRSVP();
    } else {
      setIsLoading(false);
    }
  }, [session, eventId]);

  const checkRSVP = async () => {
    try {
      const response = await fetch(`/api/rsvp?eventId=${eventId}`);
      const data = await response.json();
      setHasRSVP(data.hasRSVP || false);
    } catch (error) {
      console.error("Error checking RSVP:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRSVP = async () => {
    if (!session) {
      router.push("/auth/signin");
      return;
    }

    setIsSubmitting(true);
    try {
      if (hasRSVP) {
        // Remove RSVP
        const response = await fetch(`/api/rsvp?eventId=${eventId}`, {
          method: "DELETE",
        });
        if (response.ok) {
          setHasRSVP(false);
        }
      } else {
        // Add RSVP
        const response = await fetch("/api/rsvp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ eventId }),
        });
        if (response.ok) {
          setHasRSVP(true);
        }
      }
    } catch (error) {
      console.error("Error updating RSVP:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <Button variant="primary" size="lg" disabled>
        Loading...
      </Button>
    );
  }

  return (
    <Button
      variant={hasRSVP ? "secondary" : "primary"}
      size="lg"
      onClick={handleRSVP}
      disabled={isSubmitting}
      className="w-full md:w-auto"
    >
      {isSubmitting
        ? "Processing..."
        : hasRSVP
        ? "✓ RSVP'd"
        : "RSVP to Event"}
    </Button>
  );
}

"use client";

import React, { useState } from "react";
import Button from "../ui/Button";

interface ShareButtonProps {
  eventId: string;
  eventTitle: string;
  eventUrl?: string;
}

export default function ShareButton({
  eventId,
  eventTitle,
  eventUrl,
}: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const shareUrl = eventUrl || `${window.location.origin}/events/${eventId}`;

  const handleShare = async (platform: string) => {
    const url = encodeURIComponent(shareUrl);
    const title = encodeURIComponent(eventTitle);
    const text = encodeURIComponent(`Check out this event: ${eventTitle}`);

    let shareLink = "";

    switch (platform) {
      case "facebook":
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case "twitter":
        shareLink = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
        break;
      case "linkedin":
        shareLink = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
      case "email":
        shareLink = `mailto:?subject=${title}&body=${text}%20${url}`;
        break;
      case "copy":
        try {
          await navigator.clipboard.writeText(shareUrl);
          alert("Link copied to clipboard!");
          setIsOpen(false);
          return;
        } catch (err) {
          console.error("Failed to copy:", err);
          return;
        }
      default:
        return;
    }

    if (shareLink) {
      window.open(shareLink, "_blank", "width=600,height=400");
      setIsOpen(false);
    }
  };

  // Handle server-side rendering
  if (typeof window === "undefined") {
    return (
      <Button variant="outline" size="lg" className="w-full md:w-auto">
        Share
      </Button>
    );
  }

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="lg"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full md:w-auto"
      >
        Share
      </Button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-48 bg-primary rounded-lg shadow-lg z-20 border border-secondary-light">
            <div className="py-2">
              <button
                onClick={() => handleShare("facebook")}
                className="w-full px-4 py-2 text-left text-sm text-secondary hover:bg-secondary-light hover:text-primary transition-colors"
              >
                Facebook
              </button>
              <button
                onClick={() => handleShare("twitter")}
                className="w-full px-4 py-2 text-left text-sm text-secondary hover:bg-secondary-light hover:text-primary transition-colors"
              >
                Twitter
              </button>
              <button
                onClick={() => handleShare("linkedin")}
                className="w-full px-4 py-2 text-left text-sm text-secondary hover:bg-secondary-light hover:text-primary transition-colors"
              >
                LinkedIn
              </button>
              <button
                onClick={() => handleShare("email")}
                className="w-full px-4 py-2 text-left text-sm text-secondary hover:bg-secondary-light hover:text-primary transition-colors"
              >
                Email
              </button>
              <button
                onClick={() => handleShare("copy")}
                className="w-full px-4 py-2 text-left text-sm text-secondary hover:bg-secondary-light hover:text-primary transition-colors"
              >
                Copy Link
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

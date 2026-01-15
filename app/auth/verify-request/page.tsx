import React from "react";
import Logo from "@/components/layout/Logo";
import Card from "@/components/ui/Card";

export default function VerifyRequestPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <Card className="w-full max-w-md p-8 text-center">
        <Logo size="lg" variant="light" className="justify-center mb-6" />
        <h1 className="text-2xl font-bold text-secondary mb-4">
          Check Your Email
        </h1>
        <p className="text-secondary-light mb-6">
          We've sent you a sign-in link. Please check your email and click the
          link to complete your sign-in.
        </p>
        <div className="flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
        </div>
      </Card>
    </div>
  );
}

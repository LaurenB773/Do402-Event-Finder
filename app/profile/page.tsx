import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { PrismaClient } from "@prisma/client";
import { getEvents } from "@/lib/api/events";
import EventCard from "@/components/ui/EventCard";
import Card from "@/components/ui/Card";

const prisma = new PrismaClient();

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/auth/signin");
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      savedEvents: true,
      rsvps: true,
    },
  });

  if (!user) {
    redirect("/auth/signin");
  }

  // Get saved events
  const savedEventIds = user.savedEvents.map((se) => se.eventId);
  const allEvents = await getEvents();
  const savedEvents = allEvents.filter((e) => savedEventIds.includes(e.id));

  // Get RSVP'd events
  const rsvpEventIds = user.rsvps.map((r) => r.eventId);
  const rsvpEvents = allEvents.filter((e) => rsvpEventIds.includes(e.id));

  return (
    <div>
      <h1 className="text-3xl font-bold text-secondary mb-8">My Profile</h1>

      <div className="mb-8">
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-secondary mb-2">
            Account Information
          </h2>
          <p className="text-secondary-light">{user.email}</p>
          <p className="text-sm text-secondary-light mt-2">
            Member since {new Date(user.createdAt).toLocaleDateString()}
          </p>
        </Card>
      </div>

      {/* RSVP'd Events */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-secondary mb-6">
          My RSVPs ({rsvpEvents.length})
        </h2>
        {rsvpEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rsvpEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <p className="text-secondary-light">
              You haven't RSVP'd to any events yet.
            </p>
          </Card>
        )}
      </section>

      {/* Saved Events */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-secondary mb-6">
          Saved Events ({savedEvents.length})
        </h2>
        {savedEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <p className="text-secondary-light">
              You haven't saved any events yet.
            </p>
          </Card>
        )}
      </section>
    </div>
  );
}

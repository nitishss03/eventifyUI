"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Share2,
  Heart,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockEvents } from "@/data/events";
import { Event } from "@/types/event";

export default function EventDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [event, setEvent] = useState<Event | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRegistered, setIsRegistered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const eventId = params.id as string;
    const foundEvent = mockEvents.find((e) => e.id === eventId);

    if (foundEvent) {
      setEvent(foundEvent);
    }
    setIsLoading(false);
  }, [params.id]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatPrice = (price: number) => {
    return price === 0 ? "Free" : `$${price}`;
  };

  const handleRegister = () => {
    if (event) {
      setIsRegistered(true);
      // Placeholder registration logic
      console.log("Registering for event:", event.id);
      alert("Registration successful! (This is a placeholder)");
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event?.title,
        text: event?.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Event link copied to clipboard!");
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-1/4 mb-4"></div>
          <div className="h-96 bg-muted rounded mb-6"></div>
          <div className="space-y-4">
            <div className="h-4 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
            <div className="h-4 bg-muted rounded w-2/3"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Event Not Found
          </h1>
          <p className="text-muted-foreground mb-6">
            The event you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => router.push("/events")}>Back to Events</Button>
        </div>
      </div>
    );
  }

  const isCreator = event.isCreator || false;
  const isSoldOut = event.currentAttendees >= event.maxAttendees;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <Button variant="ghost" onClick={() => router.back()} className="mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Event Image */}
          <div className="relative">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-96 object-cover rounded-lg"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                {event.category}
              </span>
            </div>
            <div className="absolute top-4 right-4 flex gap-2">
              <Button
                variant="secondary"
                size="icon"
                onClick={handleLike}
                className={isLiked ? "bg-red-500 hover:bg-red-600" : ""}
              >
                <Heart className={`h-4 w-4 ${isLiked ? "fill-white" : ""}`} />
              </Button>
              <Button variant="secondary" size="icon" onClick={handleShare}>
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Event Details */}
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl">{event.title}</CardTitle>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(event.date)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>{event.location}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="prose prose-gray dark:prose-invert max-w-none">
                <p className="text-lg leading-relaxed">{event.description}</p>
              </div>
            </CardContent>
          </Card>

          {/* Event Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Event Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Price</h4>
                  <p className="text-2xl font-bold text-primary">
                    {formatPrice(event.price)}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">
                    Attendees
                  </h4>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-lg font-semibold">
                      {event.currentAttendees}/{event.maxAttendees}
                    </span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">
                    Category
                  </h4>
                  <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-sm">
                    {event.category}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">
                    Availability
                  </h4>
                  <span
                    className={`font-semibold ${
                      isSoldOut
                        ? "text-red-500"
                        : event.currentAttendees / event.maxAttendees > 0.8
                        ? "text-yellow-500"
                        : "text-green-500"
                    }`}
                  >
                    {isSoldOut
                      ? "Sold Out"
                      : event.currentAttendees / event.maxAttendees > 0.8
                      ? "Almost Full"
                      : "Available"}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Registration Card */}
          <Card>
            <CardHeader>
              <CardTitle>Registration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">
                  {formatPrice(event.price)}
                </div>
                <p className="text-sm text-muted-foreground">
                  {event.currentAttendees} of {event.maxAttendees} spots taken
                </p>
              </div>

              {isRegistered ? (
                <div className="text-center py-4">
                  <div className="text-green-500 font-semibold mb-2">
                    ✓ You're registered for this event!
                  </div>
                  <Button variant="outline" className="w-full">
                    View Registration Details
                  </Button>
                </div>
              ) : isCreator ? (
                <div className="text-center py-4">
                  <div className="text-muted-foreground mb-4">
                    You created this event
                  </div>
                  <div className="space-y-2">
                    <Button className="w-full">Manage Event</Button>
                    <Button variant="outline" className="w-full">
                      View Attendees
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  className="w-full"
                  onClick={handleRegister}
                  disabled={isSoldOut}
                >
                  {isSoldOut ? "Sold Out" : "Register Now"}
                </Button>
              )}

              <div className="text-xs text-muted-foreground text-center">
                By registering, you agree to our Terms of Service and Privacy
                Policy
              </div>
            </CardContent>
          </Card>

          {/* Organizer Card */}
          <Card>
            <CardHeader>
              <CardTitle>Organizer</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-3">
                <div className="h-12 w-12 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-semibold">
                    {event.creator.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">
                    {event.creator.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {event.creator.email}
                  </p>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                Contact Organizer
              </Button>
            </CardContent>
          </Card>

          {/* Share Card */}
          <Card>
            <CardHeader>
              <CardTitle>Share Event</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share via Link
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share on Social Media
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

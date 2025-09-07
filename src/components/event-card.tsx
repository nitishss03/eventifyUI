import { Calendar, MapPin, Users, Clock } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EventCardProps } from "@/types/event";

export function EventCard({
  event,
  onViewDetails,
  onRegister,
}: EventCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatPrice = (price: number) => {
    return price === 0 ? "Free" : `$${price}`;
  };

  const getAvailabilityColor = () => {
    const percentage = (event.currentAttendees / event.maxAttendees) * 100;
    if (percentage >= 90) return "text-red-500";
    if (percentage >= 70) return "text-yellow-500";
    return "text-green-500";
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="relative">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
            {event.category}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span className="bg-background/90 backdrop-blur-sm text-foreground px-2 py-1 rounded-full text-sm font-semibold">
            {formatPrice(event.price)}
          </span>
        </div>
      </div>

      <CardHeader className="pb-3">
        <CardTitle className="line-clamp-2 text-lg">{event.title}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-center text-sm text-muted-foreground">
          <Calendar className="h-4 w-4 mr-2" />
          <span>{formatDate(event.date)}</span>
        </div>

        <div className="flex items-center text-sm text-muted-foreground">
          <Clock className="h-4 w-4 mr-2" />
          <span>{event.time}</span>
        </div>

        <div className="flex items-center text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 mr-2" />
          <span className="line-clamp-1">{event.location}</span>
        </div>

        <div className="flex items-center text-sm text-muted-foreground">
          <Users className="h-4 w-4 mr-2" />
          <span className={getAvailabilityColor()}>
            {event.currentAttendees}/{event.maxAttendees} attendees
          </span>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 pt-0">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => onViewDetails(event.id)}
        >
          View Details
        </Button>
        <Button
          className="flex-1"
          onClick={() => onRegister(event.id)}
          disabled={event.currentAttendees >= event.maxAttendees}
        >
          {event.currentAttendees >= event.maxAttendees
            ? "Sold Out"
            : "Register"}
        </Button>
      </CardFooter>
    </Card>
  );
}

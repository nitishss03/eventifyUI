export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  image: string;
  category: string;
  price: number;
  maxAttendees: number;
  currentAttendees: number;
  creator: {
    id: string;
    name: string;
    email: string;
  };
  isCreator?: boolean;
}

export interface EventCardProps {
  event: Event;
  onViewDetails: (eventId: string) => void;
  onRegister: (eventId: string) => void;
}

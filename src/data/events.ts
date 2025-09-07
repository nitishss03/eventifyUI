import { Event } from "@/types/event";

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "Tech Conference 2024",
    description:
      "Join us for the biggest tech conference of the year featuring the latest innovations in AI, blockchain, and cloud computing. Network with industry leaders and discover cutting-edge technologies.",
    date: "2024-12-15",
    time: "09:00 AM",
    location: "San Francisco, CA",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop",
    category: "Technology",
    price: 299,
    maxAttendees: 500,
    currentAttendees: 342,
    creator: {
      id: "user1",
      name: "John Smith",
      email: "john@example.com",
    },
  },
  {
    id: "2",
    title: "Music Festival Summer",
    description:
      "Experience the ultimate music festival with top artists from around the world. Three days of non-stop music, food trucks, and unforgettable memories.",
    date: "2024-12-20",
    time: "06:00 PM",
    location: "Austin, TX",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop",
    category: "Music",
    price: 150,
    maxAttendees: 1000,
    currentAttendees: 756,
    creator: {
      id: "user2",
      name: "Sarah Johnson",
      email: "sarah@example.com",
    },
  },
  {
    id: "3",
    title: "Startup Pitch Competition",
    description:
      "Watch innovative startups pitch their ideas to a panel of investors. Great opportunity for networking and discovering the next big thing.",
    date: "2024-12-18",
    time: "02:00 PM",
    location: "New York, NY",
    image:
      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=600&fit=crop",
    category: "Business",
    price: 0,
    maxAttendees: 200,
    currentAttendees: 89,
    creator: {
      id: "user3",
      name: "Mike Chen",
      email: "mike@example.com",
    },
  },
  {
    id: "4",
    title: "Art Exhibition Opening",
    description:
      "Discover contemporary art from emerging and established artists. Wine and cheese reception included.",
    date: "2024-12-22",
    time: "07:00 PM",
    location: "Los Angeles, CA",
    image:
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=600&fit=crop",
    category: "Art",
    price: 25,
    maxAttendees: 150,
    currentAttendees: 67,
    creator: {
      id: "user4",
      name: "Emma Davis",
      email: "emma@example.com",
    },
  },
  {
    id: "5",
    title: "Fitness Bootcamp",
    description:
      "Join our intensive fitness bootcamp designed for all fitness levels. Transform your body and mind in just 4 weeks.",
    date: "2024-12-25",
    time: "07:00 AM",
    location: "Miami, FL",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
    category: "Fitness",
    price: 199,
    maxAttendees: 50,
    currentAttendees: 23,
    creator: {
      id: "user5",
      name: "Alex Rodriguez",
      email: "alex@example.com",
    },
  },
  {
    id: "6",
    title: "Cooking Masterclass",
    description:
      "Learn from professional chefs and master the art of fine dining. Hands-on cooking experience with premium ingredients.",
    date: "2024-12-28",
    time: "06:30 PM",
    location: "Chicago, IL",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop",
    category: "Food",
    price: 89,
    maxAttendees: 30,
    currentAttendees: 18,
    creator: {
      id: "user6",
      name: "Chef Maria",
      email: "maria@example.com",
    },
  },
];

export type User = {
  id: number;
  name: string;
  role: string;
  city: string;
  bio: string;
  hue: number;
  books: number;
};

export type Venue = {
  id: number;
  slug: string;
  name: string;
  city: string;
  blurb: string;
  about: string;
  image: string;
  tone: string;
  rooms: number;
  openSlots: number;
};

export type Slot = {
  id: number;
  roomId: number;
  venueId: number;
  label: string;
  day: string;
  hour: string;
  taken: boolean;
  room: string;
  venue: string;
};

export type Room = {
  id: number;
  venueId: number;
  name: string;
  seats: number;
  kind: string;
  slots: Slot[];
};

export type Review = {
  id: number;
  venueId: number;
  userId: number;
  stars: number;
  body: string;
  user: string;
  venue: string;
};

export type VenueDetail = Venue & {
  roomList: Room[];
  reviews: Review[];
};

export type Booking = {
  id: number;
  slotId: number;
  userId: number;
  note: string;
  status: string;
  slot: string;
  room: string;
  venue: string;
  venueId: number;
  user: string;
  image: string;
};

export type Stats = {
  venues: number;
  users: number;
  bookings: number;
  slots: number;
  openSlots: number;
};

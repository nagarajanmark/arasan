export interface Room {
  id: string;
  name: string;
  tagline: string;
  price: number;
  formattedPrice: string;
  capacity: string;
  size: string;
  bedType: string;
  view: string;
  description: string;
  features: string[];
  amenities: string[];
  image: string;
  gallery: string[];
}

export interface Amenity {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: "nature" | "comfort" | "service" | "family";
}

export interface Destination {
  id: string;
  name: string;
  distance: string;
  altitude?: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Property" | "Rooms" | "Interiors" | "Garden" | "Surroundings" | "Kotagiri";
  image: string;
  aspectRatio: "portrait" | "landscape" | "square";
  caption: string;
}

export interface BookingFormData {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomsCount: number;
  roomId: string;
  guestName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

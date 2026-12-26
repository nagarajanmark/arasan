import { Room, Amenity, Destination, GalleryItem } from "@/types";

export const HOTEL_INFO = {
  name: "Arasan Residency",
  tagline: "A Serene Escape in the Heart of Kotagiri",
  subTagline: "Discover comfort, tranquility, and unforgettable moments in the Nilgiris.",
  address: {
    line1: "27/133, St. Luke Church Road",
    area: "Kamaraj Square",
    city: "Kotagiri",
    district: "The Nilgiris",
    state: "Tamil Nadu",
    pincode: "643217",
    full: "27/133, St. Luke Church Road, Kamaraj Square, Kotagiri, The Nilgiris, Tamil Nadu – 643217",
  },
  phones: [
    { label: "Reservations & Enquiries", number: "+91 75300 34245", raw: "+917530034245" },
    { label: "Front Desk & Help", number: "+91 75300 34185", raw: "+917530034185" },
    { label: "Landline", number: "+91 4266 455532", raw: "+914266455532" },
  ],
  email: "info@arasanresidency.com",
  whatsappNumber: "917530034245",
  whatsappUrl: "https://wa.me/917530034245",
  checkInTime: "12:00 PM",
  checkOutTime: "11:00 AM",
  elevation: "1,793 m (5,882 ft) above sea level",
  climate: "Pleasant year-round hill station climate (12°C - 24°C)",
  coordinates: {
    lat: 11.4287,
    lng: 76.8776,
  },
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.825828854089!2d76.8749877!3d11.4286782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8964dca32d5e7%3A0x6b69b61655b38584!2sArasan%20Residency!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  { label: "Near Places", href: "/nearby" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const ROOMS: Room[] = [
  {
    id: "premium-room",
    name: "Premium Room",
    tagline: "Refined comfort for solo travelers and couples seeking warmth & serenity.",
    price: 2500,
    formattedPrice: "₹2,500",
    capacity: "Up to 2 Guests",
    size: "260 sq.ft",
    bedType: "Queen Size Bed",
    view: "Garden & Courtyard View",
    description:
      "Carefully designed for peaceful rejuvenation, our Premium Rooms balance rich wood accents with soft linen, ambient warm lighting, and essential modern comforts amidst the Kotagiri mist.",
    features: [
      "Queen-sized bed with plush orthopedic mattress",
      "Private attached bathroom with 24/7 hot geyser",
      "High-speed complimentary Wi-Fi",
      "32-inch LED TV with HD satellite channels",
      "Tea & coffee maker with local Nilgiri tea bags",
      "Work desk and cozy reading armchair",
    ],
    amenities: ["Free Wi-Fi", "Geyser Hot Water", "Daily Housekeeping", "LED TV", "Room Service", "Toiletries"],
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "deluxe-room",
    name: "Deluxe Room",
    tagline: "Panoramic hillside vistas coupled with spacious, tasteful interiors.",
    price: 3500,
    formattedPrice: "₹3,500",
    capacity: "Up to 3 Guests (Extra bed on request)",
    size: "340 sq.ft",
    bedType: "King Size Bed",
    view: "Kotagiri Hills & Pine Valley View",
    description:
      "Wake up to rolling Nilgiri cloudscapes. Our Deluxe Rooms boast expansive picture windows, natural wooden flooring, a plush seating lounge, and dedicated room service for a restful mountain stay.",
    features: [
      "King-sized bed with hypoallergenic premium linens",
      "Expansive windows framing scenic hillside views",
      "Dedicated seating lounge with coffee table",
      "Modern bathroom with walk-in shower & premium toiletries",
      "Electric kettle with Nilgiri specialty tea selection",
      "Generous wardrobe with electronic safe",
    ],
    amenities: ["Valley View", "Free Wi-Fi", "Geyser Hot Water", "40-inch Smart TV", "Tea/Coffee Maker", "Room Service"],
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "arasan-suite",
    name: "Arasan Suite",
    tagline: "The pinnacle of boutique luxury with separate living salon and private balcony.",
    price: 4500,
    formattedPrice: "₹4,500",
    capacity: "Up to 4 Guests",
    size: "520 sq.ft",
    bedType: "Master King Bed + Daybed",
    view: "Terrace, Garden & Mountain Panorama",
    description:
      "An elevated suite experience designed for families and discerning travelers. Features a grand master bedroom, separate living lounge, private balcony overlooking Kotagiri gardens, and priority hospitality service.",
    features: [
      "Separate master bedroom and stylish living room",
      "Private balcony offering panoramic mountain breezes",
      "Lavish en-suite bathroom with luxury fittings & organic amenities",
      "Dual LED TVs in living area and bedroom",
      "Mini refrigerator and premium beverage station",
      "Priority check-in and dedicated concierge assistance",
    ],
    amenities: ["Private Balcony", "Separate Living Room", "Priority Service", "Free Wi-Fi", "Smart TV", "Mini Fridge"],
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "arasan-max-dormitory",
    name: "Arasan Max Dormitory",
    tagline: "Spacious, sociable, and pristine accommodations tailored for larger groups & families.",
    price: 6500,
    formattedPrice: "₹6,500",
    capacity: "6 to 8 Guests",
    size: "680 sq.ft",
    bedType: "Multiple Individual Beds / Custom Layout",
    view: "Pine Groves & Open Courtyard",
    description:
      "Specially curated for trekking groups, extended family reunions, and holiday retreats. Offers generous personal space, multiple clean washrooms, secure storage, and warm Nilgiri hospitality without compromise.",
    features: [
      "Comfortable independent spring mattresses with fresh warm duvets",
      "Multiple attached modern bathrooms with geysers",
      "Personal secure lockers and charging ports for each bed",
      "Large group lounge area with smart entertainment",
      "Ample space for luggage and trekking gear",
      "Direct access to open terrace and garden walkways",
    ],
    amenities: ["Group Seating", "Multiple Bathrooms", "High-Speed Wi-Fi", "Luggage Storage", "Terrace Access", "Power Backup"],
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    ],
  },
];

export const EXPERIENCES: Amenity[] = [
  {
    id: "peaceful-garden",
    title: "Peaceful Garden",
    description:
      "A manicured green sanctuary filled with flowering Nilgiri flora, morning birdsong, and quiet stone pathways for mindful morning walks.",
    icon: "Flower2",
    category: "nature",
  },
  {
    id: "beautiful-terrace",
    title: "Beautiful Terrace",
    description:
      "An open-air viewpoint overlooking mist-draped peaks, rolling tea gardens, and celestial stargazing skies at twilight.",
    icon: "Sunrise",
    category: "nature",
  },
  {
    id: "family-friendly",
    title: "Family-Friendly Stay",
    description:
      "Thoughtfully safe architecture, attentive staff, and warm hospitality designed to ensure memorable experiences across all generations.",
    icon: "HeartHandshake",
    category: "family",
  },
  {
    id: "outdoor-play",
    title: "Outdoor Play Area",
    description:
      "Dedicated lush recreational space for children to play freely under the pristine hill station sunshine.",
    icon: "Smile",
    category: "family",
  },
  {
    id: "comfortable-rooms",
    title: "Comfortable Accommodation",
    description:
      "Cozy heated bedding, solid wood carpentry, and quiet mountain acoustics crafted for undisturbed sleep.",
    icon: "BedDouble",
    category: "comfort",
  },
  {
    id: "free-wifi",
    title: "High-Speed Free Wi-Fi",
    description:
      "Reliable connectivity across all rooms and common areas, perfect for remote working amidst peaceful hills.",
    icon: "Wifi",
    category: "service",
  },
  {
    id: "convenient-parking",
    title: "Convenient On-Site Parking",
    description:
      "Secure, spacious private parking for personal vehicles and tourist coaches right on property grounds.",
    icon: "Car",
    category: "service",
  },
  {
    id: "hot-water",
    title: "24/7 Geyser Hot Water",
    description:
      "Instant hot running water in every bathroom to relax after a day exploring the chilly Nilgiri trails.",
    icon: "Flame",
    category: "comfort",
  },
];

export const DESTINATIONS: Destination[] = [
  {
    id: "kodanad-viewpoint",
    name: "Kodanad View Point",
    distance: "18 km from Arasan Residency",
    altitude: "6,500 ft",
    description:
      "Perched high on the eastern rim of the Nilgiris, Kodanad offers breathtaking panoramic vistas of the Moyar River gorge, Thengumarahada plains, and the dramatic Bhavanisagar Dam expanse.",
    highlights: ["Moyar Gorge Panorama", "Dramatic Cloud Formations", "Picturesque Tea Estates", "Prime Photography Spot"],
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "catherine-falls",
    name: "Catherine Falls",
    distance: "8 km from Arasan Residency",
    altitude: "Double-cascading 250 ft drop",
    description:
      "Kotagiri's most celebrated waterfall plunges dramatically in two stages into the Kallar River basin, flanked by emerald shola forests and sheer cliff faces.",
    highlights: ["Twin Tier Waterfall", "Lush Shola Vegetation", "Scenic Trekking Trail", "Dolphin’s Nose Views"],
    image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "longwood-shola",
    name: "Longwood Shola Forest",
    distance: "3 km from Arasan Residency",
    altitude: "Pristine Montane Cloud Forest",
    description:
      "The only major natural pocket of ancient montane evergreen shola forest remaining within Kotagiri, serving as a vital microclimate sanctuary for endangered Nilgiri birds and giant squirrels.",
    highlights: ["Ancient Shola Ecology", "Rich Avian Biodiversity", "Peaceful Canopy Walkways", "Nilgiri Laughingthrush Habitat"],
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "elk-falls",
    name: "Elk Falls",
    distance: "7 km from Arasan Residency",
    altitude: "Uyilhatti Village Gorge",
    description:
      "Situated near Uyilhatti village, Elk Falls flows into a tranquil valley framed by orange groves and classic Badaga tribal settlements, offering quiet seclusion away from commercial crowds.",
    highlights: ["Tranquil Escarpment", "Badaga Heritage Villages", "Orange Grove Walks", "Quiet Mountain Solitude"],
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "rangasamy-pillar",
    name: "Rangasamy Pillar & Peak",
    distance: "20 km from Arasan Residency",
    altitude: "5,850 ft Sacred Monolith",
    description:
      "An awe-inspiring conical stone pillar that rises dramatically 400 feet from the surrounding valley. Revered as a sacred shrine by local hill tribes, it is surrounded by sheer cliffs and wild mountain flora.",
    highlights: ["Dramatic Rock Monolith", "Sacred Nilgiri Landmark", "Adventurous Trail Walk", "Panoramic Valley Views"],
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "john-sullivan-memorial",
    name: "John Sullivan Memorial",
    distance: "2.5 km from Arasan Residency",
    altitude: "Pindi House, Kannerimukku",
    description:
      "Built on the site of Pindi House, the first European stone bungalow established in 1819 by John Sullivan, the founder of the modern Nilgiri settlements and agricultural pioneer of the region.",
    highlights: ["Nilgiri History & Archives", "Colonial Architecture", "Indigenous Toda Artifacts", "Scenic Village Setting"],
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Misty Sunrise Over Nilgiri Ridges",
    category: "Kotagiri",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "landscape",
    caption: "The majestic golden mist rolling across the Kotagiri valley at sunrise.",
  },
  {
    id: "gal-2",
    title: "Arasan Suite Living Lounge",
    category: "Rooms",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "portrait",
    caption: "Warm timber accents, plush seating, and expansive daylight in the Arasan Suite.",
  },
  {
    id: "gal-3",
    title: "Peaceful Hotel Terrace View",
    category: "Property",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "landscape",
    caption: "Our expansive terrace overlooking the Nilgiri hills.",
  },
  {
    id: "gal-4",
    title: "Deluxe Bedroom Sanctuary",
    category: "Rooms",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "landscape",
    caption: "Spacious Deluxe Room fitted with king-size bed and modern wooden finishes.",
  },
  {
    id: "gal-5",
    title: "Lush Flora & Courtyard Garden",
    category: "Garden",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "portrait",
    caption: "Manicured gardens with indigenous flowering shrubs and cool stone paving.",
  },
  {
    id: "gal-6",
    title: "Catherine Falls Cascades",
    category: "Kotagiri",
    image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "portrait",
    caption: "The roaring dual cascade of Catherine Falls surrounded by tea estates.",
  },
  {
    id: "gal-7",
    title: "Premium Room Comfort",
    category: "Rooms",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "landscape",
    caption: "Cozy, warm tones and soft linens in our Premium Room.",
  },
  {
    id: "gal-8",
    title: "Warm Interior Accents & Details",
    category: "Interiors",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "portrait",
    caption: "Thoughtfully selected brass, teakwood, and organic textures.",
  },
  {
    id: "gal-9",
    title: "Longwood Shola Canopy",
    category: "Surroundings",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "landscape",
    caption: "Sub-tropical cloud forest canopies located just minutes from our doors.",
  },
  {
    id: "gal-10",
    title: "Group Dormitory Quarters",
    category: "Rooms",
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "landscape",
    caption: "Pristine Arasan Max Dormitory offering ample space and individual comforts.",
  },
  {
    id: "gal-11",
    title: "Evening Garden Illumination",
    category: "Garden",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "portrait",
    caption: "Warm architectural lighting highlighting the courtyard as evening rolls in.",
  },
  {
    id: "gal-12",
    title: "Rolling Emerald Tea Plantations",
    category: "Kotagiri",
    image: "https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e?auto=format&fit=crop&w=1200&q=80",
    aspectRatio: "landscape",
    caption: "Endless undulating tea slopes in Kotagiri, oldest hill retreat of the Nilgiris.",
  },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    quote:
      "Arasan Residency was the highlight of our Kotagiri trip. Quiet location, spotlessly clean rooms, and genuine Nilgiri hospitality. Waking up to the cool mountain breeze from our balcony was sheer bliss.",
    author: "Karthik Subramanian",
    location: "Chennai, India",
    stayed: "Arasan Suite",
  },
  {
    id: "t2",
    quote:
      "Kotagiri is so much calmer than Ooty, and Arasan Residency is right in the sweet spot. Close to Kamaraj Square yet peaceful. The family-friendly courtyard and private parking made our stay effortless.",
    author: "Priya & Rajesh Menon",
    location: "Bengaluru, India",
    stayed: "Deluxe Room",
  },
  {
    id: "t3",
    quote:
      "We booked the Arasan Max Dormitory for our college trekking group of seven. Truly spacious, hot water was available non-stop, and the team helped us plan our sunrise hike to Catherine Falls.",
    author: "Anand Ranganathan",
    location: "Coimbatore, India",
    stayed: "Arasan Max Dormitory",
  },
];

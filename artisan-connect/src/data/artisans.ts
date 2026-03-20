import artisanPlumber from "@/assets/artisan-plumber.jpg";
import artisanTailor from "@/assets/artisan-tailor.jpg";
import artisanElectrician from "@/assets/artisan-electrician.jpg";
import artisanCarpenter from "@/assets/artisan-carpenter.jpg";
import artisanPainter from "@/assets/artisan-painter.jpg";
import artisanWelder from "@/assets/artisan-welder.jpg";
import testimonialFunke from "@/assets/testimonial-funke.jpg";
import testimonialObinna from "@/assets/testimonial-obinna.jpg";
import testimonialAisha from "@/assets/testimonial-aisha.jpg";

export interface Artisan {
  id: string;
  name: string;
  skill: string;
  location: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  bio: string;
  image: string;
  experience: string;
  services: string[];
  reviews: Review[];
}

export interface Review {
  name: string;
  rating: number;
  text: string;
  date: string;
}

export const artisans: Artisan[] = [
  {
    id: "1",
    name: "Chidi Okafor",
    skill: "Plumbing",
    location: "Surulere, Lagos",
    rating: 4.8,
    reviewCount: 127,
    priceRange: "₦5,000 – ₦25,000",
    bio: "I've been fixing pipes and taps since I was 16, learned it from my uncle. Nothing makes me happier than solving a leak that's been giving someone trouble for weeks. I show up on time and I always clean up after.",
    image: artisanPlumber,
    experience: "11 years",
    services: ["Pipe installation", "Leak repair", "Bathroom fitting", "Water heater setup", "Drain cleaning"],
    reviews: [
      { name: "Mrs. Adeyemi", rating: 5, text: "Chidi came same day I called. Fixed the kitchen pipe in under an hour. Very neat work.", date: "2 weeks ago" },
      { name: "Tunde B.", rating: 5, text: "This guy is the real deal. He even noticed a small leak I didn't see and fixed it for free. Respect!", date: "1 month ago" },
      { name: "Grace O.", rating: 4, text: "Good work, came a bit late but communicated about it. Would still recommend.", date: "2 months ago" },
    ],
  },
  {
    id: "2",
    name: "Amina Bello",
    skill: "Tailoring",
    location: "Wuse, Abuja",
    rating: 4.9,
    reviewCount: 203,
    priceRange: "₦8,000 – ₦45,000",
    bio: "Fashion is my language. I trained at a workshop in Aba before starting my own thing here in Abuja. Whether it's ankara, lace, or English wear — I make sure you leave my shop feeling like a million bucks.",
    image: artisanTailor,
    experience: "14 years",
    services: ["Ankara styles", "Lace designs", "Corporate wear", "Alterations", "Wedding outfits"],
    reviews: [
      { name: "Chisom N.", rating: 5, text: "Amina made my asoebi for my sister's wedding and everyone was asking who my tailor was. She's amazing!", date: "1 week ago" },
      { name: "Halima Y.", rating: 5, text: "Best tailor in Wuse, no debate. She listens to what you want and delivers even better.", date: "3 weeks ago" },
      { name: "David A.", rating: 4, text: "Made a nice agbada for me. The fitting was spot on. Slightly above my budget but worth it.", date: "1 month ago" },
    ],
  },
  {
    id: "3",
    name: "Emeka Nwankwo",
    skill: "Electrical",
    location: "GRA, Port Harcourt",
    rating: 4.7,
    reviewCount: 89,
    priceRange: "₦7,000 – ₦35,000",
    bio: "Electricity is serious business and I don't play with it. I'm certified and I always make sure everything is safe before I leave. I've wired whole buildings from scratch and I also do small home fixes.",
    image: artisanElectrician,
    experience: "9 years",
    services: ["House wiring", "Generator installation", "Panel upgrades", "Lighting setup", "Fault finding"],
    reviews: [
      { name: "Mr. Eze", rating: 5, text: "Emeka rewired my whole flat. No issues since then, and that was 8 months ago. Solid work.", date: "1 month ago" },
      { name: "Joy M.", rating: 4, text: "Fixed my generator connection quickly. Professional guy.", date: "2 months ago" },
      { name: "Kenneth U.", rating: 5, text: "Very knowledgeable. Explained everything he was doing which I appreciated.", date: "3 months ago" },
    ],
  },
  {
    id: "4",
    name: "Baba Tunde",
    skill: "Carpentry",
    location: "Bodija, Ibadan",
    rating: 4.6,
    reviewCount: 156,
    priceRange: "₦10,000 – ₦80,000",
    bio: "Wood tells a story if you listen. I've been working with my hands for over 20 years. From kitchen cabinets to full wardrobes, I build things that last. My workshop is in Bodija but I travel for big jobs.",
    image: artisanCarpenter,
    experience: "22 years",
    services: ["Custom furniture", "Kitchen cabinets", "Door frames", "Roof trusses", "Wood repair"],
    reviews: [
      { name: "Folake T.", rating: 5, text: "Baba Tunde built our dining table and 6 chairs. It's been 3 years and it still looks brand new!", date: "2 weeks ago" },
      { name: "Segun K.", rating: 4, text: "Great craftsman. Took a bit longer than expected but the wardrobe is beautiful.", date: "1 month ago" },
      { name: "Ngozi P.", rating: 5, text: "The best carpenter in Ibadan. He made book shelves for my office and they're stunning.", date: "2 months ago" },
    ],
  },
  {
    id: "5",
    name: "Blessing Udo",
    skill: "Painting",
    location: "Lekki, Lagos",
    rating: 4.8,
    reviewCount: 74,
    priceRange: "₦15,000 – ₦60,000",
    bio: "I see every wall as a canvas. Whether you want simple emulsion or something more creative, I bring my best every time. I'm tidy, I'm on time, and I genuinely love what I do.",
    image: artisanPainter,
    experience: "7 years",
    services: ["Interior painting", "Exterior painting", "Textured walls", "Wallpaper installation", "Color consultation"],
    reviews: [
      { name: "Ada C.", rating: 5, text: "Blessing transformed my living room! She even helped me pick the right colours. So talented.", date: "3 weeks ago" },
      { name: "Mike O.", rating: 5, text: "Very professional, covered all the furniture properly and left no mess. Impressed.", date: "1 month ago" },
      { name: "Uche E.", rating: 4, text: "Good work on the exterior. Rain delayed things a bit but she finished strong.", date: "2 months ago" },
    ],
  },
  {
    id: "6",
    name: "Ibrahim Musa",
    skill: "Welding",
    location: "Sabon Gari, Kano",
    rating: 4.5,
    reviewCount: 98,
    priceRange: "₦12,000 – ₦70,000",
    bio: "I make gates, burglar proofs, railings — anything metal. People know my work because it's strong and it looks good. I don't cut corners. If you want something that'll stand for 20 years, come to me.",
    image: artisanWelder,
    experience: "16 years",
    services: ["Gate fabrication", "Burglar proofing", "Railings", "Metal furniture", "Structural welding"],
    reviews: [
      { name: "Alhaji Baba", rating: 5, text: "Ibrahim made my compound gate and it's the finest on the street. Everyone asks about it.", date: "1 month ago" },
      { name: "Sarah J.", rating: 4, text: "Good burglar proof work. Solid and well painted. Fair price too.", date: "2 months ago" },
      { name: "Yusuf D.", rating: 5, text: "Built metal shelves for my shop. Very sturdy and neat. Will use him again.", date: "3 months ago" },
    ],
  },
];

export const categories = [
  { name: "Plumbing", icon: "🔧", description: "Pipes, taps, and water systems", count: 234 },
  { name: "Electrical", icon: "⚡", description: "Wiring, generators, and lighting", count: 189 },
  { name: "Tailoring", icon: "🧵", description: "Ankara, lace, and bespoke fits", count: 312 },
  { name: "Carpentry", icon: "🪚", description: "Furniture, cabinets, and woodwork", count: 156 },
  { name: "Painting", icon: "🎨", description: "Interior, exterior, and creative walls", count: 98 },
  { name: "Welding", icon: "🔩", description: "Gates, railings, and metal work", count: 143 },
];

export const testimonials = [
  {
    name: "Funke Adebayo",
    location: "Ikeja, Lagos",
    text: "I was so tired of calling random numbers from poles on the street. This app actually showed me real artisans with reviews and everything. Found a plumber in 10 minutes flat.",
    rating: 5,
    image: testimonialFunke,
  },
  {
    name: "Obinna Eze",
    location: "Enugu",
    text: "My carpenter was brilliant. He even suggested better wood options that saved me money. This is how it should be — connecting with people who actually care about their work.",
    rating: 5,
    image: testimonialObinna,
  },
  {
    name: "Aisha Mohammed",
    location: "Kaduna",
    text: "Used it to find a tailor for my wedding outfits. Amina was recommended with 4.9 stars and honestly she deserved all of them. The dress was perfect.",
    rating: 5,
    image: testimonialAisha,
  },
];

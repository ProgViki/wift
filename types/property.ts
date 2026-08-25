export type Property = {
  id: string;
  title: string;
  price: number;
  type: string;
  city: string;
  purpose: string;
  featured: boolean;
  description: string;
  location: string;
  images: string[];
  bedrooms: number;
  bathrooms: number;
  area: number;
//   type: "House" | "Apartment" | "Land" | "Commercial" | "Office" | "Retail" | "Industrial | "Duplex";
  agentId: string;
  lat: number;
  lng: number;
};
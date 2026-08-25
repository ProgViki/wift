export type Property = {
  id: string;
  title: string;
  price: number;
  location: string;
  images: string[];
  bedrooms: number;
  bathrooms: number;
  area: number;
  type: "house" | "apartment" | "land";
  agentId: string;
  lat: number;
  lng: number;
};
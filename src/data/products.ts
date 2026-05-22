import saree from "@/assets/saree-banarasi.jpg";
import choker from "@/assets/product-choker.jpg";
import jhumka from "@/assets/product-jhumka.jpg";
import bangles from "@/assets/product-bangles.jpg";
import colSaree from "@/assets/collection-sarees.jpg";
import colJewel from "@/assets/collection-jewellery.jpg";
import colAtelier from "@/assets/collection-atelier.jpg";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  subtitle?: string;
  description?: string;
};

export const products: Product[] = [
  {
    id: "crimson-heritage-saree",
    name: "The Crimson Heritage Saree",
    category: "Banarasi",
    price: 42500,
    image: saree,
    subtitle: "In Sindoor Red & Antique Gold",
    description:
      "A masterpiece of archival design, this Banarasi tissue silk saree features a dense jaal of Kadwa weaving. The antique zari imparts a muted, regal glow designed for the discerning bride who values craftsmanship over ostentation. Woven over 120 days in the holy city of Varanasi, it is a testament to unhurried luxury.",
  },
  {
    id: "navratna-polki-choker",
    name: "Navratna Polki Choker",
    category: "Fine Jewelry",
    price: 115000,
    image: choker,
    subtitle: "Hand-set uncut diamonds",
    description: "An heirloom polki choker crafted in 22k gold with pearl drops and natural ruby accents.",
  },
  {
    id: "heritage-pearl-jhumkas",
    name: "Heritage Pearl Jhumkas",
    category: "Fine Jewelry",
    price: 125000,
    image: jhumka,
    subtitle: "Temple-inspired silhouette",
    description: "Sculpted in 22k gold with hand-strung pearls and faceted ruby cabochons.",
  },
  {
    id: "rajputana-kundan-bangles",
    name: "Rajputana Kundan Bangles",
    category: "Fine Jewelry",
    price: 210000,
    image: bangles,
    subtitle: "A pair of regal cuffs",
    description: "Inspired by the courts of Mewar — kundan-set pair with coral bead trims.",
  },
];

export const collections = [
  { id: "heritage-sarees", name: "Heritage Sarees", image: colSaree },
  { id: "bridal-jewellery", name: "Bridal Jewellery", image: colJewel },
  { id: "the-atelier", name: "The Atelier", image: colAtelier },
];

export const formatPrice = (n: number) =>
  "₹ " + n.toLocaleString("en-IN");

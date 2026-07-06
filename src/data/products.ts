export interface Product {
  id: string;
  name: string;
  collection: 'Kanchipuram Silk' | 'Bridal Collection' | 'Temple Border' | 'Designer Silks' | 'Festive Collection';
  price: number; // in INR
  rating: number;
  reviewsCount: number;
  description: string;
  details: {
    fabric: string;
    zariType: string;
    weavingTime: string;
    origin: string;
  };
  images: string[]; // [Main, Alternate]
}

export const products: Product[] = [
  {
    id: "saree-01",
    name: "Swarna Mayil Kanchipuram",
    collection: "Bridal Collection",
    price: 135000,
    rating: 4.9,
    reviewsCount: 24,
    description: "An heirloom masterwork in rich vermillion red, featuring pure gold zari threads intricately woven with peacock and chakra motifs along a heavy traditional border.",
    details: {
      fabric: "100% Pure Double-Warp Mulberry Silk",
      zariType: "Pure 24k Gold & Silver Zari (3G certified)",
      weavingTime: "160 Hours (Handwoven)",
      origin: "Kanchipuram, Tamil Nadu"
    },
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    id: "saree-02",
    name: "Vaikundam Temple Border",
    collection: "Temple Border",
    price: 88000,
    rating: 4.8,
    reviewsCount: 18,
    description: "Inspired by ancient Dravidian temple carvings, this deep forest green saree displays striking rust-orange tower (Gopuram) borders embellished with pure silver zari work.",
    details: {
      fabric: "Pure Kora & Mulberry Silk Blend",
      zariType: "Tested Silver Zari",
      weavingTime: "110 Hours (Handwoven)",
      origin: "Kanchipuram, Tamil Nadu"
    },
    images: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    id: "saree-03",
    name: "Rajkumari Crimson Bridal",
    collection: "Bridal Collection",
    price: 185000,
    rating: 5.0,
    reviewsCount: 31,
    description: "The ultimate bridal statement. An all-over gold brocade crimson silk saree featuring complex floral vines (Jall) and matching heavy pallu designed for royal weddings.",
    details: {
      fabric: "Heavy Weight Pure Mulberry Silk (Petni Joinery)",
      zariType: "Premium 24k Gold Zari",
      weavingTime: "240 Hours (Handwoven)",
      origin: "Kanchipuram Heritage Guild"
    },
    images: [
      "https://images.unsplash.com/photo-1583391265517-35bbdad01209?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    id: "saree-04",
    name: "Mayilkan Cerulean Silk",
    collection: "Kanchipuram Silk",
    price: 95000,
    rating: 4.7,
    reviewsCount: 15,
    description: "A spectacular peacock blue-green dual tone silk saree displaying elegant coin motifs on the body and an ornate gold zari pallu with micro-motifs.",
    details: {
      fabric: "Dual-Tone Pure Silk",
      zariType: "Genuine Silver Zari with Gold Gilt",
      weavingTime: "125 Hours (Handwoven)",
      origin: "Kanchipuram, Tamil Nadu"
    },
    images: [
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    id: "saree-05",
    name: "Aradhana Pastel Rose",
    collection: "Designer Silks",
    price: 78000,
    rating: 4.9,
    reviewsCount: 12,
    description: "Modern elegance meets traditional weave. A delicate dusty rose silk body matched with a sleek contrast aubergine border and abstract silver zari vines.",
    details: {
      fabric: "Fine Weave Mulberry Silk",
      zariType: "Half-Fine Silver Zari",
      weavingTime: "95 Hours (Handwoven)",
      origin: "Kanchipuram Custom Looms"
    },
    images: [
      "https://images.unsplash.com/photo-1554188248-986adbb73be4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583391265517-35bbdad01209?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    id: "saree-06",
    name: "Kalyani Mustard Ochre",
    collection: "Festive Collection",
    price: 65000,
    rating: 4.6,
    reviewsCount: 9,
    description: "A bright mustard yellow base featuring red borders with checks (Kattams) containing tiny rudraksha and diamond patterns, ideal for festive celebrations.",
    details: {
      fabric: "Lightweight Pure Silk",
      zariType: "Tested Copper & Silver Zari",
      weavingTime: "80 Hours (Handwoven)",
      origin: "Kanchipuram, Tamil Nadu"
    },
    images: [
      "https://images.unsplash.com/photo-1502264591199-237e1249655f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    id: "saree-07",
    name: "Rudraksh Indigo Heritage",
    collection: "Kanchipuram Silk",
    price: 110000,
    rating: 4.9,
    reviewsCount: 20,
    description: "A dramatic dark indigo saree showcasing fine concentric gold lines on the body, juxtaposed with a brilliant red border filled with heavy Rudraksha zari bands.",
    details: {
      fabric: "Premium Mulberry Silk (Heavy Warp)",
      zariType: "Pure Gold Plated Silver Zari",
      weavingTime: "140 Hours (Handwoven)",
      origin: "Kanchipuram Loom-masters"
    },
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=800&auto=format&fit=crop"
    ]
  },
  {
    id: "saree-08",
    name: "Madhurya Ivory & Gold",
    collection: "Festive Collection",
    price: 125000,
    rating: 5.0,
    reviewsCount: 22,
    description: "Purity and luxury refined. An elegant off-white ivory silk saree adorned with classic gold zari stripes and an exquisite tissue gold zari pallu.",
    details: {
      fabric: "Mulberry Silk & Fine Gold Tissue",
      zariType: "Pure 24k Gold Zari Weave",
      weavingTime: "150 Hours (Handwoven)",
      origin: "Kanchipuram Heritage Looms"
    },
    images: [
      "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1554188248-986adbb73be4?q=80&w=800&auto=format&fit=crop"
    ]
  }
];

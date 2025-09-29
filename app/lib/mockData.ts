export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  inStock: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Emzor Paracetamol",
    description: "Effective pain relief and fever reducer for adults and children.",
    price: 5.99,
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop",
    category: "Pain Relief",
    inStock: true,
  },
  {
    id: "2",
    name: "Emzor Vitamin C",
    description: "Immune support and antioxidant supplement for daily use.",
    price: 8.50,
    imageUrl: "https://images.unsplash.com/photo-1606889464198-fcb18894cf50?q=80&w=800&auto=format&fit=crop",
    category: "Vitamins & Supplements",
    inStock: true,
  },
  {
    id: "3",
    name: "Emzor Cough Syrup",
    description: "Soothes irritated throats and suppresses coughs.",
    price: 7.25,
    imageUrl: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=800&auto=format&fit=crop",
    category: "Cold & Flu",
    inStock: true,
  },
  {
    id: "4",
    name: "Emzor Antihistamine",
    description: "Relieves allergy symptoms including sneezing and itchy eyes.",
    price: 9.99,
    imageUrl: "https://images.unsplash.com/photo-1626716493197-adf81f3d1641?q=80&w=800&auto=format&fit=crop",
    category: "Allergy",
    inStock: true,
  },
  {
    id: "5",
    name: "Emzor Antibacterial Cream",
    description: "Treats minor skin infections and promotes healing.",
    price: 6.75,
    imageUrl: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=800&auto=format&fit=crop",
    category: "First Aid",
    inStock: false,
  },
  {
    id: "6",
    name: "Emzor Multivitamin",
    description: "Complete daily nutritional support for adults.",
    price: 12.50,
    imageUrl: "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?q=80&w=800&auto=format&fit=crop",
    category: "Vitamins & Supplements",
    inStock: true,
  },
];

export const faqs: FAQ[] = [
  {
    id: "1",
    question: "How do I place an order online?",
    answer: "You can browse our products, add items to your cart, and proceed to checkout. Follow the steps to provide shipping and payment information to complete your order.",
    category: "Orders",
  },
  {
    id: "2",
    question: "What payment methods do you accept?",
    answer: "We accept credit/debit cards, bank transfers, and mobile payment options for all online purchases.",
    category: "Payment",
  },
  {
    id: "3",
    question: "How long does shipping take?",
    answer: "Standard delivery typically takes 3-5 business days within the country. Express shipping options are available at checkout for faster delivery.",
    category: "Shipping",
  },
  {
    id: "4",
    question: "Can I return a product?",
    answer: "Yes, unopened products can be returned within 30 days of purchase. Please contact our customer service team to initiate a return.",
    category: "Returns",
  },
  {
    id: "5",
    question: "Are your products approved by health authorities?",
    answer: "Yes, all our pharmaceutical products are approved by relevant health authorities and meet the required safety and efficacy standards.",
    category: "Product Information",
  },
  {
    id: "6",
    question: "Do you offer discounts for bulk purchases?",
    answer: "Yes, we offer special pricing for bulk orders. Please contact our sales team for more information about bulk purchase discounts.",
    category: "Pricing",
  },
];

export const companyInfo = {
  name: "Emzor Pharmaceutical",
  founded: 1985,
  mission: "To provide quality medicines and healthcare solutions that improve people's lives.",
  vision: "To be the leading pharmaceutical company in Africa, known for innovation, quality, and accessibility.",
  address: {
    street: "123 Pharma Way",
    city: "Lagos",
    state: "Lagos State",
    country: "Nigeria",
    zip: "100001",
  },
  contact: {
    phone: "+234-123-4567-890",
    email: "contact@emzorpharma.com",
    socialMedia: {
      facebook: "facebook.com/emzorpharma",
      twitter: "twitter.com/emzorpharma",
      instagram: "instagram.com/emzorpharma",
    },
  },
  services: [
    {
      id: "1",
      title: "Pharmaceutical Manufacturing",
      description: "We produce high-quality medicines following international standards.",
    },
    {
      id: "2",
      title: "Healthcare Consultation",
      description: "Our healthcare professionals provide expert advice on medications and treatments.",
    },
    {
      id: "3",
      title: "Research & Development",
      description: "We invest in research to develop innovative healthcare solutions.",
    },
  ],
};

export interface Design {
  id: number;
  title: string;
  author: string;
  image: string;
  category: string;
  likes: number;
}

export const designs: Design[] = [
  {
    id: 1,
    title: "Finpay - Fintech Landing Page",
    author: "Dipa Inhouse",
    image: "/images/finpay.png",
    category: "Web Design",
    likes: 2300,
  },
  {
    id: 2,
    title: "Dashboard UI",
    author: "Nixtio",
    image: "/images/dashboard.png",
    category: "UI",
    likes: 1000,
  },
  // aur designs add karo...
];

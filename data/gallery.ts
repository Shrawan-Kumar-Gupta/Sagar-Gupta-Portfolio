// HOW TO ADD PHOTOS
// 1. Copy your photo into /public/images/moments
// 2. Add one entry below: file name, title, category, alt text, and the photo's width and height in pixels.
// Delete the placeholder entries when you add your own.
export const categories = ["Daily Life", "School Memories", "Friends", "Special Moments", "Travel & Experiences"] as const;
export type Category = (typeof categories)[number];

export type Moment = { src: string; title: string; category: Category; alt: string; width: number; height: number };

export const moments: Moment[] = [
  { src: "/images/moments/daily-life-1.jpeg", title: "Daily life photo", category: "Daily Life", alt: "Placeholder for a Daily Life photo", width: 800, height: 1000 },
  { src: "/images/moments/school-1.jpeg", title: "School memory", category: "School Memories", alt: "Placeholder for a School Memories photo", width: 1000, height: 700 },
  { src: "/images/moments/friends-1.jpeg", title: "Friends photo", category: "Friends", alt: "Placeholder for a Friends photo", width: 800, height: 800 },
  { src: "/images/moments/school-2.jpeg", title: "Another school memory", category: "School Memories", alt: "Placeholder for a School Memories photo", width: 800, height: 1000 },
  { src: "/images/moments/special-1.jpeg", title: "Special moment", category: "Special Moments", alt: "Placeholder for a Special Moments photo", width: 800, height: 1100 },
  { src: "/images/moments/special-2.jpeg", title: "Special moment", category: "Special Moments", alt: "Placeholder for a Special Moments photo", width: 800, height: 1100 },
  { src: "/images/moments/travel-1.jpeg", title: "Travel photo", category: "Travel & Experiences", alt: "Placeholder for a Travel and Experiences photo", width: 1000, height: 750 },
  { src: "/images/moments/daily-life-2.jpeg", title: "Another daily life photo", category: "Daily Life", alt: "Placeholder for a Daily Life photo", width: 900, height: 700 },
  { src: "/images/moments/school-3.jpeg", title: "Another school memory", category: "School Memories", alt: "Placeholder for a School Memories photo", width: 800, height: 1000 },
  { src: "/images/moments/travel-2.jpeg", title: "Another travel photo", category: "Travel & Experiences", alt: "Placeholder for a Travel and Experiences photo", width: 800, height: 900 },
];

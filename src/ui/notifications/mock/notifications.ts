export type CardType =
  | "Payment"
  | "Delivery"
  | "Travel"
  | "System"
  | "Bonuses";

export interface INotification {
  id: string;
  date: string;     
  type: CardType;
  title: string;
  time: string;
  avatar?: string;
  description?: string;
  amount?: number;
  balance?: number;
  card?: string;
}

export const notifications: INotification[] = [
  {
    id: "1",
    date: "2025-06-17",
    type: "Payment",
    title: "Received from Anna",
    amount: 110,
    card: "4385",
    balance: 4098.12,
    time: "17:49",
    avatar:
      "https://assets.bucketlistly.blog/sites/5adf778b6eabcc00190b75b1/content_entry5adf77af6eabcc00190b75b6/6075185986d092000b192d0a/files/best-free-travel-images-main-image-hd-op.webp",
  },
  {
    id: "2",
    date: "2025-06-16",
    type: "Delivery",
    title: "See our limited offer!",
    description:
      "Would you like to visit new countries?\nMaybe it’s your time!",
    time: "23:08",
  },
  {
    id: "3",
    date: "2025-06-16",
    type: "Travel",
    title: "Sent to •• 2041",
    amount: -14.62,
    card: "4385",
    balance: 3987.5,
    time: "06:18",
  },
  {
    id: "4",
    date: "2025-03-24",
    type: "Bonuses",
    title: "New login into account",
    description: "You have logged in from a new location:\niOS 26.0.1 · 109.255.84.7 · Spain",
    time: "15:44",
  },
];

export const tabs: Array<"All" | CardType> = [
  "All",
  "Payment",
  "Delivery",
  "Travel",
  "System",
  "Bonuses",
];

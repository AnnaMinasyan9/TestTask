import dayjs from "dayjs";
import {
  ITopCategory,
  IExpensesInfo,
  ICard,
  ProgressColors,
} from "./types";

export const topCategories: ITopCategory[] = [
  { id: "travel", title: "Travel", icon: "Travel" },
  { id: "delivery", title: "Delivery", icon: "Delivery" },
  { id: "bonuses", title: "Bonuses", icon: "Bonuses" },
  { id: "support", title: "Support", icon: "Support" },
];

export const expensesInfo: IExpensesInfo = {
  month: "June",
  total: "5,091",
  segments: [40, 25, 20, 15],
};

export const progressColors: ProgressColors = [
  "#CC3F02",
  "#FE5900",
  "#FF9332",
  "#FFD8A5",
];

const today = dayjs().format("YYYY-MM-DD");
const yesterday = dayjs().subtract(1, "day").format("YYYY-MM-DD");

export const cards: ICard[] = [
  {
    id: "1",
    type: "Debit",
    balance: 4098.12,
    last4: "1111",
    expenses: { month: "June", total: "178.66", segments: [30, 30, 20, 10] },
    history: [
      {
        id: 1,
        title: "Matthew Billson",
        category: "Money Transfer",
        price: 56.19,
        date: `${today}T12:08:00`,
        url: "https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940",
      },
      {
        id: 2,
        title: "Starbucks",
        category: "Food",
        price: 122.47,
        date: `${yesterday}T19:21:00`,
        url: "https://cdn.prod.website-files.com/659a9ef71c962485037fcc8f/65ed11b9d9252c7b9cd65ec1_Starbucks-logo.webp",
      },
      {
        id: 3,
        title: "Netflix",
        category: "Entertainment",
        price: 13.17,
        date: "2025-06-08T08:53:00",
        url: "https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940",
      },
      {
        id: 4,
        title: "McDonald's",
        category: "Food",
        price: 18.9,
        date: "2025-06-08T14:31:00",
        url: "https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940",
      },
    ],
  },

  {
    id: "2",
    type: "Virtual",
    balance: 14.71,
    last4: "4385",
    expenses: { month: "June", total: "13.17", segments: [40, 25, 20, 15] },
    history: [
      {
        id: 1,
        title: "Matthew Billson2",
        category: "Money Transfer2",
        price: 100.19,
        date: `${today}T12:08:00`,
        url: "https://i.pinimg.com/736x/b9/e3/53/b9e3537cc520e3b57bd89f8ad03f1b77.jpg",
      },
      {
        id: 2,
        title: "Starbucks2",
        category: "Food2",
        price: 100.47,
        date: `${yesterday}T19:21:00`,
        url: "https://cdn.prod.website-files.com/659a9ef71c962485037fcc8f/65ed11b9d9252c7b9cd65ec1_Starbucks-logo.webp",
      },
      {
        id: 3,
        title: "Netflix2",
        category: "Entertainment2",
        price: 1333.17,
        date: "2025-06-08T08:53:00",
        url: "https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940",
      },
      {
        id: 4,
        title: "McDonald's",
        category: "Food",
        price: 18.9,
        date: "2025-06-08T14:31:00",
        url: "https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940",
      },
    ],
  },
];

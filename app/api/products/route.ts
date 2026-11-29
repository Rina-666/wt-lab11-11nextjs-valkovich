const books = [
  {
    id: 1,
    name: "Мастер и Маргарита",
    price: 35,
    category: "Классика",
    description: "Роман Михаила Булгакова в подарочном зимнем издании.",
    isAvailable: true,
  },
  {
    id: 2,
    name: "Преступление и наказание",
    price: 28,
    category: "Русская классика",
    description: "Психологический роман Фёдора Достоевского.",
    isAvailable: true,
  },
  {
    id: 3,
    name: "1984",
    price: 32,
    category: "Антиутопия",
    description: "Культовый роман Джорджа Оруэлла.",
    isAvailable: false,
  },
];

export async function GET() {
  return Response.json(books);
}
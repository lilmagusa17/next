import dotenv from "dotenv";

dotenv.config();

const API_BASE = process.env.NEXT_PUBLIC_API ?? "http://localhost:3001";
const SEED_EMAIL = process.env.SEED_USER_EMAIL;
const SEED_PASSWORD = process.env.SEED_USER_PASSWORD;

if (!SEED_EMAIL || !SEED_PASSWORD) {
  console.error(
    "Missing SEED_USER_EMAIL or SEED_USER_PASSWORD in .env (needed for auth/login)."
  );
  process.exit(1);
}

const books = [
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    price: 120000,
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt / David Thomas",
    price: 98000,
  },
  {
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    price: 150000,
  },
  {
    title: "Refactoring",
    author: "Martin Fowler",
    price: 110000,
  },
  {
    title: "Domain-Driven Design",
    author: "Eric Evans",
    price: 130000,
  },
  {
    title: "El infinito en un junco",
    author: "Irene Vallejo",
    price: 65000,
  },
  {
    title: "Sapiens: De animales a dioses",
    author: "Yuval Noah Harari",
    price: 72000,
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    price: 69000,
  },
];

async function login() {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: SEED_EMAIL, password: SEED_PASSWORD }),
  });
  if (!response.ok) {
    throw new Error(`Login failed: ${response.status} ${await response.text()}`);
  }
  const payload = await response.json();
  return payload.token;
}

async function createBook(token, book) {
  const response = await fetch(`${API_BASE}/book`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(book),
  });

  if (response.ok) {
    return { ok: true };
  }

  const message = await response.text();
  return { ok: false, status: response.status, message };
}

async function main() {
  console.log(`Seeding ${books.length} books into ${API_BASE}...`);
  let token;
  try {
    token = await login();
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }

  let successCount = 0;
  for (const book of books) {
    const result = await createBook(token, book);
    if (result.ok) {
      successCount += 1;
      console.log(`✔ Created ${book.title}`);
    } else {
      console.warn(
        `⚠ Could not create "${book.title}" (${result.status}): ${result.message}`
      );
    }
  }

  console.log(
    `Done. ${successCount}/${books.length} books created (check warnings above for duplicates or validation errors).`
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

import { api } from "@/lib/api";
import type { Book, BookCreate, BookUpdate } from "@/lib/types";

export async function listBooks(): Promise<Book[]> {
  return api<Book[]>("/book");
}

export async function listBooksByAuthor(author: string): Promise<Book[]> {
  return api<Book[]>(`/book/author/${encodeURIComponent(author)}`);
}

export async function listAvailableBooks(): Promise<Book[]> {
  return api<Book[]>("/book/status/available");
}

export async function listSoldBooks(): Promise<Book[]> {
  return api<Book[]>("/book/status/sold");
}

export async function getBook(id: string): Promise<Book> {
  return api<Book>(`/book/${id}`);
}

export async function createBook(payload: BookCreate): Promise<Book> {
  return api<Book>("/book", {
    method: "POST",
    body: payload,
  });
}

export async function updateBook(
  id: string,
  payload: BookUpdate
): Promise<Book> {
  return api<Book>(`/book/${id}`, {
    method: "PATCH",
    body: payload,
  });
}

export async function removeBook(id: string): Promise<void> {
  await api<void>(`/book/${id}`, { method: "DELETE" });
}

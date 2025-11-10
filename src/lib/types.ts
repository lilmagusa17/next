export type User = {
  id: string;
  email: string;
  name: string;
};

export type UserCreate = {
  name: string;
  email: string;
  password: string;
};

export type UserUpdate = Partial<UserCreate>;

export type Book = {
  id: string;
  title: string;
  author: string;
  price: number;
  isSold: boolean;
};

export type BookCreate = {
  title: string;
  author: string;
  price: number;
};

export type BookUpdate = Partial<BookCreate>;

export type LoginResponse = { token: string };

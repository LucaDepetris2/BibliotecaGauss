export interface Book {
  id: number;
  name: string;
  author: string;
  status: 'Available' | 'Rented';
}

export interface BookInput {
  name: string;
  author: string;
  status: string;
}

export interface User {
  id: number;
  name: string;
}

export interface UserInput {
  name: string;
  password: string;
}

export interface Rental {
  id: number;
  userId: number;
  userName: string;
  bookId: number;
  bookName: string;
}

export interface RentalInput {
  userId: number;
  bookId: number;
}

export interface LoginInput {
  name: string;
  password: string;
}

export interface AuthUser {
  id: number;
  name: string;
}

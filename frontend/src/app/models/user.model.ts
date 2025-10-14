export interface User {
  id?: number;
  name: string;
  email: string;
  phone: string;
  created_at?: string;
  updated_at?: string;
}

// Tipo para criação sem ID
export type CreateUser = Omit<User, 'id'>;
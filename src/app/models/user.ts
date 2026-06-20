export type UserRole = 'admin' | 'competitor';

export interface User {
  id: number;
  username: string;
  password: string;
  nome: string;
  role: UserRole;
}

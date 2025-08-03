export type Role = 'admin' | 'user' | 'moderator';
export type Status = 'active' | 'banned' | 'pending';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  status: Status;
  createdAt: string;
}

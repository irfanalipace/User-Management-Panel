import { create } from "zustand";

export type Role = "admin" | "user" | "moderator";
export type Status = "active" | "banned" | "pending";

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  status: Status;
  createdAt: string;
}

interface UserStore {
  users: User[];
  fetchUsers: () => void;
  addUser: (user: Omit<User, "id" | "createdAt">) => void;
  updateUser: (id: number, fields: Partial<User>) => void;
  deleteUser: (id: number) => void;
}

export const useUserStore = create<UserStore>((set, get) => {
  const fetchUsers = () => {
    const dummyUsers: User[] = [
      {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        role: "admin",
        status: "active",
        createdAt: new Date().toISOString(),
      },
      {
        id: 2,
        name: "Jane Smith",
        email: "jane@example.com",
        role: "user",
        status: "pending",
        createdAt: new Date().toISOString(),
      },
      {
        id: 3,
        name: "Alice Johnson",
        email: "alice@example.com",
        role: "moderator",
        status: "active",
        createdAt: new Date().toISOString(),
      },
    ];
    console.log("Fetched dummy users");
    set({ users: dummyUsers });
  };

  return {
    users: [],
    fetchUsers,

    addUser: (user) => {
      const newUser = {
        ...user,
        id: Date.now(),
        createdAt: new Date().toISOString(),
      };
      set((state) => ({ users: [...state.users, newUser] }));
    },

    updateUser: (id, fields) => {
      set((state) => ({
        users: state.users.map((u) => (u.id === id ? { ...u, ...fields } : u)),
      }));
    },

    deleteUser: (id) => {
      set((state) => ({
        users: state.users.filter((u) => u.id !== id),
      }));
    },
  };
});

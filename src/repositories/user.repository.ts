import { User } from "../types/user.types";

let db: User[] = [
  { id: "user1", username: 'john_doe', email: 'john@example.com', name: 'John Doe', age: 30 },
  { id: "user2", username: 'jane_smith', email: 'jane@example.com', name: 'Jane Smith', age: 25 },
];

export const userRepository = {
  findAll() {
    return db;
  },

  findById(id: string) {
    return db.find(u => u.id === id);
  },

  findByEmail(email: string) {
    return db.find(u => u.email === email);
  },

  findByUsername(username: string) {
    return db.find(u => u.username === username);
  },

  create(user: User) {
    db.push(user);
    return user;
  },

  update(id: string, updated: User) {
    const idx = db.findIndex(u => u.id === id);
    db[idx] = updated;
    return updated;
  },

  delete(id: string) {
    const idx = db.findIndex(u => u.id === id);
    if (idx === -1) return false;

    db.splice(idx, 1);
    return true;
  }
};

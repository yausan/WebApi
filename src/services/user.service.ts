import { userRepository } from "../repositories/user.repository";
import { CreateUserDto, UpdateUserDto } from "../dtos/user.dto";

export const userService = {
  getAll() {
    return userRepository.findAll();
  },

  getOne(id: string) {
    return userRepository.findById(id);
  },

  create(data: CreateUserDto) {
    const { id, username, email, name, age } = data;

    if (!id || !username || !email || !name)
      return { error: "Id, Username, email, and name are required", code: 400 };

    if (userRepository.findById(id))
      return { error: "User ID already exists", code: 409 };

    if (userRepository.findByEmail(email))
      return { error: "Email already exists", code: 409 };

    if (userRepository.findByUsername(username))
      return { error: "Username already exists", code: 409 };

    const newUser = { id, username, email, name, age: age || null };

    return { data: userRepository.create(newUser) };
  },

  update(id: string, data: UpdateUserDto) {
    const { username, email, name, age } = data;

    const existing = userRepository.findById(id);
    if (!existing) return { error: "User not found", code: 404 };

    if (!username || !email || !name)
      return { error: "Username, email, and name are required", code: 400 };

    if (userRepository.findByEmail(email) && existing.email !== email)
      return { error: "Email already exists", code: 409 };

    if (userRepository.findByUsername(username) && existing.username !== username)
      return { error: "Username already exists", code: 409 };

    const updated = {
      id,
      username,
      email,
      name,
      age: age || existing.age
    };

    return { data: userRepository.update(id, updated) };
  },

  delete(id: string) {
    if (!userRepository.findById(id))
      return { error: "User not found", code: 404 };

    userRepository.delete(id);
    return { data: true };
  }
};

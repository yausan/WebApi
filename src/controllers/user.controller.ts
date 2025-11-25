import { Request, Response } from "express";
import { userService } from "../services/user.service";

export const getUsers = (req: Request, res: Response) => {
  res.json(userService.getAll());
};

export const getUser = (req: Request, res: Response) => {
  const user = userService.getOne(req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });

  res.json(user);
};

export const createUser = (req: Request, res: Response) => {
  const result = userService.create(req.body);

  if (result.error)
    return res.status(result.code).json({ error: result.error });

  res.status(201).json(result.data);
};

export const updateUser = (req: Request, res: Response) => {
  const result = userService.update(req.params.id, req.body);

  if (result.error)
    return res.status(result.code).json({ error: result.error });

  res.json(result.data);
};

export const deleteUser = (req: Request, res: Response) => {
  const result = userService.delete(req.params.id);

  if (result.error)
    return res.status(result.code).json({ error: result.error });

  res.status(204).send();
};

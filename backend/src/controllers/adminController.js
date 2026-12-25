import { AppError } from "../utils/AppError.js";
import { parseId, paginate } from "../utils/utility.js";
import {
  validateName,
  validateEmail,
  validatePhone,
} from "../utils/validator.js";
import { listUsers, updateUser } from "../models/userModel.js";

export async function getUsers(req, res) {
  const { items, ...pageInfo } = paginate(await listUsers(), req.query);
  res.json({ users: items, ...pageInfo });
}

export async function editUser(req, res) {
  const { name, email, phone } = req.body ?? {};
  if (name === undefined && email === undefined && phone === undefined) {
    throw new AppError("Send name, email or phone", 400);
  }
  const error =
    (name !== undefined && validateName(name)) ||
    (email !== undefined && validateEmail(email)) ||
    (phone !== undefined && validatePhone(phone));
  if (error) {
    throw new AppError(error, 400);
  }
  const user = await updateUser(parseId(req.params.id), {
    name: name?.trim(),
    email: email?.trim().toLowerCase(),
    phone: phone?.trim(),
  });
  if (!user) {
    throw new AppError("User not found", 404);
  }
  res.json({ message: "User updated", user });
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BCRYPT_BYTES = 72;

export function validateRegister(body) {
  const { name, email, password } = body ?? {};

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email and password are required";
  }
  if (name.trim().length < 2 || name.trim().length > 100) {
    return "Name must be between 2 and 100 characters";
  }
  if (email.trim().length > 255 || !EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (Buffer.byteLength(password, "utf8") > MAX_BCRYPT_BYTES) {
    return "Password must be at most 72 bytes";
  }

  return null;
}

export function validateLogin(body) {
  const { email, password } = body ?? {};

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  if (email.trim().length > 255 || !EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (Buffer.byteLength(password, "utf8") > MAX_BCRYPT_BYTES) {
    return "Password must be at most 72 bytes";
  }

  return null;
}

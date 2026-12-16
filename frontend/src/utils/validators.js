const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin({ email, password }) {
  const errors = {};
  if (typeof email !== "string" || !email.trim()) {
    errors.email = "Email is required";
  } else if (email.trim().length > 255 || !EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (typeof password !== "string" || !password) {
    errors.password = "Password is required";
  } else if (new TextEncoder().encode(password).length > 72) {
    errors.password = "Password must be at most 72 bytes";
  }
  return errors;
}

export function validateRegister({ name, email, password, confirmPassword }) {
  const errors = {};
  if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
    errors.name = "Name must be between 2 and 100 characters";
  }
  if (typeof email !== "string" || !email.trim()) {
    errors.email = "Email is required";
  } else if (email.trim().length > 255 || !EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (typeof password !== "string" || password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (new TextEncoder().encode(password).length > 72) {
    errors.password = "Password must be at most 72 bytes";
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }
  return errors;
}

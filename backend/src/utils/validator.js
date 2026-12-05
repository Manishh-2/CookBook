const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NUMBER_OR_SYMBOL_REGEX = /[0-9]|[^A-Za-z0-9\s]/;

function validatePasswordPair(password, confirmPassword) {
  if (typeof password !== "string" || typeof confirmPassword !== "string") {
    return "Password and confirm password are required";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  if (!NUMBER_OR_SYMBOL_REGEX.test(password)) {
    return "Password must include at least one number or symbol";
  }
  if (password !== confirmPassword) {
    return "Passwords do not match";
  }
  return null;
}

export function validateRegister(body) {
  const fullName = body?.fullName ?? body?.full_name;
  const email = body?.email;
  const password = body?.password;
  const confirmPassword = body?.confirmPassword ?? body?.confirm_password;

  if (
    typeof fullName !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    typeof confirmPassword !== "string"
  ) {
    return "Full name, email, password and confirm password are required";
  }
  if (fullName.trim().length < 2) {
    return "Full name must be at least 2 characters";
  }
  if (fullName.trim().length > 100) {
    return "Full name must be at most 100 characters";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  return validatePasswordPair(password, confirmPassword);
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
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  return null;
}

export function validateForgotPassword(body) {
  const { email } = body ?? {};
  if (typeof email !== "string" || !email.trim()) {
    return "Email is required";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  return null;
}

export function validateResetPassword(body) {
  const token = body?.token;
  const newPassword = body?.newPassword ?? body?.new_password ?? body?.password;
  const confirmPassword = body?.confirmPassword ?? body?.confirm_password;

  if (typeof token !== "string" || !token.trim()) {
    return "Reset token is required";
  }
  return validatePasswordPair(newPassword, confirmPassword);
}

export function validateChangePassword(body) {
  const currentPassword = body?.currentPassword ?? body?.current_password;
  const newPassword = body?.newPassword ?? body?.new_password;
  const confirmPassword = body?.confirmPassword ?? body?.confirm_password;

  if (typeof currentPassword !== "string" || !currentPassword) {
    return "Current password is required";
  }
  const passwordError = validatePasswordPair(newPassword, confirmPassword);
  if (passwordError) {
    return passwordError;
  }
  if (currentPassword === newPassword) {
    return "New password must be different from your current password";
  }
  return null;
}

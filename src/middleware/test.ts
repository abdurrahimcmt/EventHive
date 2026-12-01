try {
  const newUser = await authRepository.createUser(userData);
  return newUser;
} catch (error) {
  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "23505"
  ) {
    throw new AppError("Email already registered", 409);
  }

  throw error;
}
export const getStoredUser = () => {
  try {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      return null;
    }

    const user = JSON.parse(storedUser);
    if (!user || typeof user !== "object" || Array.isArray(user)) {
      throw new Error("Stored user data is invalid");
    }

    return user;
  } catch {
    try {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    } catch {
      // Storage may be unavailable; callers can still treat the user as signed out.
    }
    return null;
  }
};

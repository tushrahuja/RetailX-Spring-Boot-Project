export function getRole() {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role;
  } catch (error) {
    // Invalid token - clear it and return null
    localStorage.removeItem("token");
    return null;
  }
}

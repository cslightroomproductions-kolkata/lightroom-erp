export async function getPackages() {
  const res = await fetch("/api/packages");

  if (!res.ok) {
    throw new Error("Failed to fetch packages");
  }

  return res.json();
}
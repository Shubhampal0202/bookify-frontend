export function createInitials(name) {
  return name
    .trim()
    .split(" ")
    .map((val) => val[0])
    .join("")
    .toUpperCase();
}

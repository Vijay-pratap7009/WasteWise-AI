import type { UserRole } from "./types";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const USER_ROLE_OPTIONS: Array<{ value: UserRole; label: string }> = [
  { value: "citizen", label: "Citizen" },
  { value: "ngo", label: "NGO" },
  { value: "municipality", label: "Municipality" },
  { value: "admin", label: "Admin" },
];

export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

export const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024;

export type UserRole = "citizen" | "ngo" | "municipality" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  created_at: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface Report {
  id: string;
  user_id: string;
  image_url: string;
  lat: number | null;
  lng: number | null;
  address: string | null;
  status: "reported" | "in_progress" | "resolved";
  created_at: string;
}

export interface ReportListResponse {
  items: Report[];
  total: number;
}
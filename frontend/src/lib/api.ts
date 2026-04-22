import { AuthResponse, Report, ReportListResponse } from "./types";
import type { UserRole } from "./types";
import { API_BASE_URL } from "./constants";

class ApiService {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      if (typeof window !== "undefined") {
        localStorage.setItem("token", token);
      }
    } else if (typeof window !== "undefined") {
      localStorage.removeItem("token");
    }
  }

  getToken(): string | null {
    if (this.token) return this.token;
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("token");
    }
    return this.token;
  }

  private async fetch<T>(path: string, options: RequestInit = {}): Promise<T> {
    const token = this.getToken();
    const headers = new Headers(options.headers);

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    if (!(options.body instanceof FormData) && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }

    const res = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
    if (!res.ok) {
      const error = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(getApiErrorMessage(error));
    }

    return res.json();
  }

  async register(
    name: string,
    email: string,
    password: string,
    role: UserRole = "citizen"
  ): Promise<AuthResponse> {
    return this.fetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password, role }),
    });
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    return this.fetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  }

  async getMe() {
    return this.fetch<AuthResponse["user"]>("/api/auth/me");
  }

  async createReport(
    image: File,
    lat?: number,
    lng?: number,
    address?: string
  ): Promise<Report> {
    const formData = new FormData();
    formData.append("image", image);
    if (lat !== undefined) formData.append("lat", lat.toString());
    if (lng !== undefined) formData.append("lng", lng.toString());
    if (address) formData.append("address", address);
    return this.fetch("/api/reports/", {
      method: "POST",
      body: formData,
    });
  }

  async getReports(skip = 0, limit = 20): Promise<ReportListResponse> {
    return this.fetch(`/api/reports/?skip=${skip}&limit=${limit}`);
  }

  async getReport(id: string): Promise<Report> {
    return this.fetch(`/api/reports/${id}`);
  }

  async healthCheck() {
    return this.fetch<{ status: string; service: string }>("/api/health");
  }
}

function getApiErrorMessage(error: unknown): string {
  if (typeof error === "object" && error !== null && "detail" in error) {
    const detail = (error as { detail: unknown }).detail;
    if (typeof detail === "string") {
      return detail;
    }
    if (Array.isArray(detail)) {
      return detail
        .map((item) =>
          typeof item === "object" && item !== null && "msg" in item
            ? String((item as { msg: unknown }).msg)
            : String(item)
        )
        .join(", ");
    }
  }

  return "API request failed";
}

export const api = new ApiService();

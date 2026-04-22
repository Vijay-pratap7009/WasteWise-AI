import { create } from "zustand";
import { User, Report, UserRole } from "./types";
import { api } from "./api";

interface AppState {
  user: User | null;
  token: string | null;
  reports: Report[];
  reportsTotal: number;
  isLoading: boolean;
  error: string | null;

  login: (email: string, password: string) => Promise<void>;
  register: (
    name: string,
    email: string,
    password: string,
    role: UserRole
  ) => Promise<void>;
  logout: () => void;
  loadUser: () => Promise<void>;

  fetchReports: (skip?: number, limit?: number) => Promise<void>;
  submitReport: (
    image: File,
    lat?: number,
    lng?: number,
    address?: string
  ) => Promise<boolean>;
  clearError: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  token: null,
  reports: [],
  reportsTotal: 0,
  isLoading: false,
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.login(email, password);
      api.setToken(res.access_token);
      set({ token: res.access_token, user: res.user, isLoading: false });
    } catch (err: unknown) {
      set({ error: getErrorMessage(err), isLoading: false });
    }
  },

  register: async (name, email, password, role) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.register(name, email, password, role);
      api.setToken(res.access_token);
      set({ token: res.access_token, user: res.user, isLoading: false });
    } catch (err: unknown) {
      set({ error: getErrorMessage(err), isLoading: false });
    }
  },

  logout: () => {
    api.setToken(null);
    set({ user: null, token: null, reports: [], reportsTotal: 0, error: null });
  },

  loadUser: async () => {
    const token = api.getToken();
    if (!token) return;
    set({ token });
    try {
      const user = await api.getMe();
      set({ user, token });
    } catch {
      api.setToken(null);
      set({ token: null, user: null, reports: [], reportsTotal: 0 });
    }
  },

  fetchReports: async (skip = 0, limit = 20) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.getReports(skip, limit);
      set({ reports: res.items, reportsTotal: res.total, isLoading: false });
    } catch (err: unknown) {
      set({ error: getErrorMessage(err), isLoading: false });
    }
  },

  submitReport: async (image, lat, lng, address) => {
    set({ isLoading: true, error: null });
    try {
      await api.createReport(image, lat, lng, address);
      await get().fetchReports();
      set({ isLoading: false });
      return true;
    } catch (err: unknown) {
      set({ error: getErrorMessage(err), isLoading: false });
      return false;
    }
  },

  clearError: () => set({ error: null }),
}));

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong";
}

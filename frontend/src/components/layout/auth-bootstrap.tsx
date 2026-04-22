"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/store";

export function AuthBootstrap() {
  const loadUser = useAppStore((state) => state.loadUser);

  useEffect(() => {
    void loadUser();
  }, [loadUser]);

  return null;
}

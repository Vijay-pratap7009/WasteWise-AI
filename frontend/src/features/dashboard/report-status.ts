import type { LucideIcon } from "lucide-react";
import { AlertTriangle, CheckCircle, Clock } from "lucide-react";
import type { Report } from "@/lib/types";

type StatusConfig = {
  color: string;
  bg: string;
  icon: LucideIcon;
  label: string;
};

export const statusConfig: Record<Report["status"], StatusConfig> = {
  reported: {
    color: "text-warning",
    bg: "bg-warning/10 border-warning/20",
    icon: AlertTriangle,
    label: "Reported",
  },
  in_progress: {
    color: "text-accent",
    bg: "bg-accent/10 border-accent/20",
    icon: Clock,
    label: "In Progress",
  },
  resolved: {
    color: "text-success",
    bg: "bg-success/10 border-success/20",
    icon: CheckCircle,
    label: "Resolved",
  },
};

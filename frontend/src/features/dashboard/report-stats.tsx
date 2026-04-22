"use client";

import { motion } from "framer-motion";
import { AlertTriangle, BarChart3, CheckCircle, Clock } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { Report } from "@/lib/types";

type ReportStatsProps = {
  reports: Report[];
  reportsTotal: number;
};

export function ReportStats({ reports, reportsTotal }: ReportStatsProps) {
  const stats = buildStats(reports, reportsTotal);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.4 }}
        >
          <Card className="text-center">
            <CardContent className="pt-6">
              <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

type Stat = {
  label: string;
  value: number;
  icon: LucideIcon;
  color: string;
};

function buildStats(reports: Report[], reportsTotal: number): Stat[] {
  return [
    {
      label: "Total Reports",
      value: reportsTotal,
      icon: BarChart3,
      color: "text-primary",
    },
    {
      label: "Reported",
      value: countByStatus(reports, "reported"),
      icon: AlertTriangle,
      color: "text-warning",
    },
    {
      label: "In Progress",
      value: countByStatus(reports, "in_progress"),
      icon: Clock,
      color: "text-accent",
    },
    {
      label: "Resolved",
      value: countByStatus(reports, "resolved"),
      icon: CheckCircle,
      color: "text-success",
    },
  ];
}

function countByStatus(reports: Report[], status: Report["status"]) {
  return reports.filter((report) => report.status === status).length;
}

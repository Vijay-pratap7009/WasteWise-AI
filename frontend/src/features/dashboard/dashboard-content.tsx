"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ImageIcon, RefreshCw, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ReportCard } from "@/features/dashboard/report-card";
import { ReportStats } from "@/features/dashboard/report-stats";
import { api } from "@/lib/api";
import { useAppStore } from "@/lib/store";

export function DashboardContent() {
  const router = useRouter();
  const { user, reports, reportsTotal, isLoading, fetchReports, token } =
    useAppStore();

  useEffect(() => {
    const storedToken = api.getToken();
    if (!user && !token && !storedToken) {
      router.replace("/auth");
    }
  }, [router, token, user]);

  useEffect(() => {
    if (user || token) {
      void fetchReports();
    }
  }, [fetchReports, token, user]);

  if (!user && !token) {
    return null;
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-1">
                <span className="gradient-text">Dashboard</span>
              </h1>
              <p className="text-slate-400">
                {user ? `Welcome back, ${user.name}` : "Loading..."}
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => fetchReports()}
                className="gap-2"
              >
                <RefreshCw
                  className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`}
                />
                Refresh
              </Button>
              <Button
                size="sm"
                onClick={() => router.push("/upload")}
                className="gap-2"
              >
                <Upload className="w-4 h-4" />
                New Report
              </Button>
            </div>
          </div>

          <ReportStats reports={reports} reportsTotal={reportsTotal} />

          <div className="mb-4">
            <h2 className="text-xl font-semibold mb-4">Recent Reports</h2>
          </div>

          {isLoading && reports.length === 0 ? (
            <div className="text-center py-16">
              <RefreshCw className="w-8 h-8 text-primary mx-auto mb-4 animate-spin" />
              <p className="text-slate-400">Loading reports...</p>
            </div>
          ) : reports.length === 0 ? (
            <Card className="text-center py-16">
              <CardContent>
                <ImageIcon className="w-12 h-12 text-slate-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Reports Yet</h3>
                <p className="text-slate-400 mb-6">
                  Be the first to report waste in your area
                </p>
                <Button onClick={() => router.push("/upload")} className="gap-2">
                  <Upload className="w-4 h-4" />
                  Create First Report
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reports.map((report, i) => (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                >
                  <ReportCard report={report} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

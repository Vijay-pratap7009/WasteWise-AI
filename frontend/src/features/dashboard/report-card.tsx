import Image from "next/image";
import { ImageIcon, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { API_BASE_URL } from "@/lib/constants";
import type { Report } from "@/lib/types";
import { statusConfig } from "./report-status";

type ReportCardProps = {
  report: Report;
};

export function ReportCard({ report }: ReportCardProps) {
  const status = statusConfig[report.status] || statusConfig.reported;
  const StatusIcon = status.icon;
  const hasCoordinates = report.lat !== null && report.lng !== null;

  return (
    <Card className="glass-card-hover overflow-hidden transition-all duration-300">
      <div className="relative h-48 bg-surface-light">
        {report.image_url ? (
          <Image
            src={`${API_BASE_URL}${report.image_url}`}
            alt="Waste report"
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
            unoptimized
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-500">
            <ImageIcon className="w-10 h-10" />
          </div>
        )}
        <div
          className={`absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${status.bg} ${status.color}`}
        >
          <StatusIcon className="w-3 h-3" />
          {status.label}
        </div>
      </div>
      <CardContent className="pt-4">
        <div className="space-y-2">
          {report.address && (
            <div className="flex items-start gap-2 text-sm text-slate-400">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="line-clamp-2">{report.address}</span>
            </div>
          )}
          {hasCoordinates && (
            <div className="text-xs text-slate-500">
              Coordinates: {report.lat?.toFixed(4)}, {report.lng?.toFixed(4)}
            </div>
          )}
          <div className="text-xs text-slate-500">
            {formatReportDate(report.created_at)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function formatReportDate(value: string) {
  return new Date(value).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

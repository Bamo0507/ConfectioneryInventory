"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ElementType } from "react";

interface KpiCardProps {
  label: string;
  value: number;
  icon: ElementType;
  format?: "number" | "currency" | "integer";
  trend?: string;
  className?: string;
}

function formatValue(value: number, format: KpiCardProps["format"]): string {
  if (format === "currency") {
    return value.toLocaleString("es-GT", {
      style: "currency",
      currency: "GTQ",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
  if (format === "number") {
    return value.toLocaleString("es-GT", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
  return value.toLocaleString("es-GT");
}

export function KpiCard({
  label,
  value,
  icon: Icon,
  format = "integer",
  trend,
  className,
}: KpiCardProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (value === 0) {
      setDisplayValue(0);
      return;
    }
    const duration = 800;
    const steps = 40;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(current);
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <Card className={cn("bg-card rounded-xl border-0 shadow-sm", className)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm text-muted-foreground truncate">{label}</p>
            <p
              className="text-3xl font-bold tabular-nums mt-1 tracking-tight"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {formatValue(displayValue, format)}
            </p>
            {trend && (
              <p className="text-xs text-muted-foreground mt-1">{trend}</p>
            )}
          </div>
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <Icon className="size-5 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

"use client";

import { motion } from "framer-motion";
import { Users, UserPlus, CheckCircle2, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Lead } from "@/types/lead";

interface StatsCardsProps {
  leads: Lead[];
}

export function StatsCards({ leads }: StatsCardsProps) {
  const totalLeads = leads.length;
  const newLeads = leads.filter((lead) => lead.status === "New").length;
  const convertedLeads = leads.filter(
    (lead) => lead.status === "Converted"
  ).length;
  const pendingFollowUps = leads.filter(
    (lead) => lead.status === "Contacted" || lead.status === "Interested"
  ).length;

  const stats = [
    {
      title: "Total Leads",
      value: totalLeads,
      description: "Saved in database",
      icon: Users,
      iconBg: "bg-indigo-50 text-indigo-600 ring-indigo-100",
      glow: "from-indigo-500/10 to-transparent",
    },
    {
      title: "New Leads",
      value: newLeads,
      description: "Waiting for contact",
      icon: UserPlus,
      iconBg: "bg-sky-50 text-sky-600 ring-sky-100",
      glow: "from-sky-500/10 to-transparent",
    },
    {
      title: "Converted Leads",
      value: convertedLeads,
      description: "Closed successfully",
      icon: CheckCircle2,
      iconBg: "bg-emerald-50 text-emerald-600 ring-emerald-100",
      glow: "from-emerald-500/10 to-transparent",
    },
    {
      title: "Pending Follow-ups",
      value: pendingFollowUps,
      description: "Contacted or interested",
      icon: Clock,
      iconBg: "bg-amber-50 text-amber-600 ring-amber-100",
      glow: "from-amber-500/10 to-transparent",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map(
        ({ title, value, description, icon: Icon, iconBg, glow }, idx) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05, ease: "easeOut" }}
          >
            <Card className="relative overflow-hidden">
              <div
                className={cn(
                  "pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br blur-xl",
                  glow
                )}
              />
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      {title}
                    </p>
                    <div className="mt-2 text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                      {value}
                    </div>
                    <p className="mt-1 text-xs text-slate-500">{description}</p>
                  </div>
                  <div
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1",
                      iconBg
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )
      )}
    </div>
  );
}

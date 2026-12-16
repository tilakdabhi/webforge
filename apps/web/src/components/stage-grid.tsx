"use client";

import { motion } from "motion/react";

import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import type { Stage } from "@/lib/stages";

export function StageGrid({ stages }: { stages: Stage[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stages.map((stage, i) => (
        <motion.div
          key={stage.title}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06, duration: 0.4 }}
        >
          <Card className="h-full">
            <span className="font-mono text-xs text-muted-foreground">
              {String(i + 1).padStart(2, "0")}
            </span>
            <CardTitle>{stage.title}</CardTitle>
            <CardDescription>{stage.tools.join(" · ")}</CardDescription>
            <code className="mt-auto text-xs text-accent-foreground">{stage.where}</code>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

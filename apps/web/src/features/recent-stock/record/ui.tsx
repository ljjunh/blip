"use client";

import { useEffect } from "react";
import type { RecentStock } from "@/entities/recent-stock";
import { recordRecentStock } from "./action/record";

export function RecordRecentStock({ stockCode, name }: RecentStock) {
  useEffect(() => {
    recordRecentStock({ stockCode, name });
  }, [stockCode, name]);

  return null;
}

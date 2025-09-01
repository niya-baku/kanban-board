import { useEffect, useState } from "react";
import { fetchTaskStats } from "@/lib/actions";
import type { Board } from "@/types";

interface TaskStats {
  total: number;
  todo: number;
  inProgress: number;
  done: number;
  completionRate: number;
}

export function useTaskStats(board: Board) {
  const [statsPromise, setStatsPromise] = useState<Promise<TaskStats> | null>(
    null,
  );

  useEffect(() => {
    setStatsPromise(fetchTaskStats(board));
  }, [board]);

  return { statsPromise };
}
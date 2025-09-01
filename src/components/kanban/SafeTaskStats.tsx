/*
  use()フックを使用しない場合の実装例
*/

"use client";

import { useEffect, useMemo, useState } from "react";
import { fetchTaskStats } from "@/lib/actions";
import type { Board } from "@/types";

interface TaskStatsProps {
  board: Board;
}

interface TaskStats {
  total: number;
  todo: number;
  inProgress: number;
  done: number;
  completionRate: number;
}

export function SafeTaskStats({ board }: TaskStatsProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState<TaskStats | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const loadStats = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // 非同期統計取得（1.5秒の遅延をシミュレート）
        await fetchTaskStats();

        if (!mounted) return;

        // 実際の統計を計算
        const totalTasks = board.columns.reduce(
          (sum, column) => sum + column.tasks.length,
          0,
        );
        const todoTasks =
          board.columns.find((col) => col.id === "todo")?.tasks.length || 0;
        const inProgressTasks =
          board.columns.find((col) => col.id === "in_progress")?.tasks.length ||
          0;
        const doneTasks =
          board.columns.find((col) => col.id === "done")?.tasks.length || 0;
        const completionRate =
          totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

        const calculatedStats: TaskStats = {
          total: totalTasks,
          todo: todoTasks,
          inProgress: inProgressTasks,
          done: doneTasks,
          completionRate,
        };

        setStats(calculatedStats);
        setIsLoading(false);
      } catch (_err) {
        if (!mounted) return;
        setError("統計情報の取得に失敗しました");
        setIsLoading(false);
      }
    };

    loadStats();

    return () => {
      mounted = false;
    };
  }, [board.columns]); // board.columnsの変化で確実に検出

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
        <div className="text-red-800 text-sm">{error}</div>
      </div>
    );
  }

  if (isLoading) {
    return <TaskStatsLoading />;
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        📊 タスク統計情報
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
          <div className="text-sm text-gray-500">総タスク数</div>
        </div>

        <div className="text-center">
          <div className="text-2xl font-bold text-gray-600">{stats.todo}</div>
          <div className="text-sm text-gray-500">Todo</div>
        </div>

        <div className="text-center">
          <div className="text-2xl font-bold text-yellow-600">
            {stats.inProgress}
          </div>
          <div className="text-sm text-gray-500">進行中</div>
        </div>

        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">{stats.done}</div>
          <div className="text-sm text-gray-500">完了</div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">完了率</span>
          <span className="text-lg font-semibold text-green-600">
            {stats.completionRate}%
          </span>
        </div>

        <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${stats.completionRate}%` }}
          />
        </div>
      </div>

      <div className="mt-3 text-xs text-gray-400 flex items-center">
        <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-1"></span>
        useEffectベースの安全な非同期データ取得（自動更新対応）
      </div>
    </div>
  );
}

// ローディング用のスケルトンコンポーネント
export function TaskStatsLoading() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
      <div className="animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["total", "todo", "progress", "done"].map((type) => (
            <div key={`skeleton-${type}`} className="text-center">
              <div className="h-8 bg-gray-200 rounded w-12 mx-auto mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-16 mx-auto"></div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <div className="h-4 bg-gray-200 rounded w-12"></div>
            <div className="h-6 bg-gray-200 rounded w-12"></div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2"></div>
        </div>

        <div className="mt-3 h-3 bg-gray-200 rounded w-32"></div>
      </div>
    </div>
  );
}

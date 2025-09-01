"use client";

import { use, useEffect, useState } from "react";

interface TaskStatsProps {
  statsPromise: Promise<TaskStats>;
}

interface TaskStats {
  total: number;
  todo: number;
  inProgress: number;
  done: number;
  completionRate: number;
}

export function AsyncTaskStats({ statsPromise }: TaskStatsProps) {
  const [isMounted, setIsMounted] = useState(false);

  // クライアントサイドでのみ動作するようにする
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // サーバーサイドレンダリング中は何も表示しない
  if (!isMounted) {
    return <TaskStatsLoading />;
  }

  // 🔧 修正：use()フックで取得したデータを実際に使用
  const stats = use(statsPromise);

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
        <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mr-1"></span>
        use()フックで非同期データ取得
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
          {["total", "todo", "inProgress", "done"].map((statType) => (
            <div key={`skeleton-stat-${statType}`} className="text-center">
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

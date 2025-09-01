"use client";

import { Suspense } from "react";
import type { Board } from "@/types";

// カスタムHooksのインポート
import { useBoardState } from "@/hooks/useBoardState";
import { useTaskStats } from "@/hooks/useTaskStats";
import { useTaskSearch } from "@/hooks/useTaskSearch";
import { useTaskOperations } from "@/hooks/useTaskOperations";
import { ErrorBoundary } from "../ErrorBoundary";
import { AsyncTaskStats, TaskStatsLoading } from "./AsyncTaskStats";
import { Column } from "./Column";
import { SearchBar } from "./SearchBar";

interface KanbanBoardProps {
  initialBoard?: Board;
}

export function KanbanBoard({ initialBoard }: KanbanBoardProps) {
  // カスタムHooksの使用
  const { board, setBoard } = useBoardState({ initialBoard });
  const { statsPromise } = useTaskStats(board);
  const { searchTerm, setSearchTerm, filteredTasks, getFilteredColumn } = useTaskSearch(board);
  const { isPending, handleTaskAdded, handleTaskMove } = useTaskOperations({ setBoard });

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{board.title}</h1>
        <p className="text-gray-600 mb-4">
          React 19の新機能を活用したカンバンボード
          {isPending && (
            <span className="ml-2 text-blue-600 text-sm">・移動処理中...</span>
          )}
        </p>

        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          resultCount={searchTerm ? filteredTasks.length : undefined}
        />
      </header>

      {/* 【修正実験】React 19 use()フック版（安全なPromise作成） */}
      <ErrorBoundary>
        {statsPromise ? (
          <Suspense fallback={<TaskStatsLoading />}>
            <AsyncTaskStats statsPromise={statsPromise} />
          </Suspense>
        ) : (
          <TaskStatsLoading />
        )}
      </ErrorBoundary>

      <main className="flex gap-6 overflow-x-auto pb-4">
        {board.columns.map((column) => {
          const filteredColumn = getFilteredColumn(column);
          return (
            <Column
              key={column.id}
              column={filteredColumn}
              onTaskMove={handleTaskMove}
              onTaskAdded={handleTaskAdded}
            />
          );
        })}
      </main>
    </div>
  );
}

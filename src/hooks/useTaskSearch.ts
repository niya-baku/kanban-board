import { useDeferredValue, useMemo, useState } from "react";
import type { Board, Task } from "@/types";

export function useTaskSearch(board: Board) {
  const [searchTerm, setSearchTerm] = useState("");
  
  // useDeferredValueで検索処理を最適化
  const deferredSearchTerm = useDeferredValue(searchTerm);

  // 全タスクを取得
  const allTasks = useMemo(() => {
    return board.columns.flatMap((column) => column.tasks);
  }, [board.columns]);

  // 検索結果をフィルタリング
  const filteredTasks = useMemo(() => {
    if (!deferredSearchTerm.trim()) {
      return allTasks;
    }

    return allTasks.filter(
      (task) =>
        task.title.toLowerCase().includes(deferredSearchTerm.toLowerCase()) ||
        task.description
          ?.toLowerCase()
          .includes(deferredSearchTerm.toLowerCase()),
    );
  }, [allTasks, deferredSearchTerm]);

  // 検索結果に基づいてカラムのタスクをフィルタリング
  const getFilteredColumn = (column: (typeof board.columns)[0]) => {
    if (!searchTerm.trim()) {
      return column;
    }

    const columnFilteredTasks = column.tasks.filter((task) =>
      filteredTasks.some((filteredTask) => filteredTask.id === task.id),
    );

    return {
      ...column,
      tasks: columnFilteredTasks,
    };
  };

  return {
    searchTerm,
    setSearchTerm,
    filteredTasks,
    getFilteredColumn,
  };
}
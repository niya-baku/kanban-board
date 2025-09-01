import { useState } from "react";
import type { Column as ColumnType, Task } from "@/types";
import { AddTaskForm } from "./AddTaskForm";
import { TaskCard } from "./TaskCard";

interface ColumnProps {
  column: ColumnType;
  onTaskMove: (taskId: string, fromColumn: string, toColumn: string) => void;
  onTaskAdded: (task: Task) => void;
}

export function Column({ column, onTaskMove, onTaskAdded }: ColumnProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleTaskAdded = (task: Task) => {
    setShowAddForm(false);
    onTaskAdded(task);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    try {
      const dragData = JSON.parse(e.dataTransfer.getData("application/json"));
      const { taskId, fromColumnId } = dragData;

      if (fromColumnId !== column.id) {
        onTaskMove(taskId, fromColumnId, column.id);
      }
    } catch (error) {
      console.error("ドロップデータの解析に失敗しました:", error);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 w-80 shrink-0">
      <header className="p-4 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900">{column.title}</h2>
        <span className="text-sm text-gray-500">
          {column.tasks.length}件のタスク
        </span>
      </header>

      <div
        className={`p-4 space-y-3 min-h-[200px] transition-colors ${
          isDragOver ? "bg-blue-50 border-blue-200" : ""
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {column.tasks.map((task) => (
          <TaskCard key={task.id} task={task} onMove={onTaskMove} />
        ))}

        {column.tasks.length === 0 && !showAddForm && (
          <div
            className={`text-center py-8 transition-colors ${
              isDragOver ? "text-blue-600" : "text-gray-400"
            }`}
          >
            {isDragOver ? "ここにドロップ" : "タスクがありません"}
          </div>
        )}

        {showAddForm && (
          <AddTaskForm
            status={column.id}
            onTaskAdded={handleTaskAdded}
            onCancel={() => setShowAddForm(false)}
          />
        )}
      </div>

      <footer className="p-4 border-t border-gray-100">
        {!showAddForm ? (
          <button
            type="button"
            onClick={() => setShowAddForm(true)}
            className="w-full text-left text-gray-500 hover:text-gray-700 transition-colors"
          >
            + タスクを追加
          </button>
        ) : (
          <div className="text-xs text-gray-400 text-center">
            上記フォームでタスクを追加
          </div>
        )}
      </footer>
    </div>
  );
}

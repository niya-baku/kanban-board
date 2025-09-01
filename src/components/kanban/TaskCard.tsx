import type { Priority, Task } from "@/types";

interface TaskCardProps {
  task: Task;
  onMove: (taskId: string, fromColumn: string, toColumn: string) => void;
}

const priorityColors: Record<Priority, string> = {
  low: "bg-blue-100 text-blue-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-red-100 text-red-800",
};

const priorityLabels: Record<Priority, string> = {
  low: "低",
  medium: "中",
  high: "高",
};

export function TaskCard({ task }: TaskCardProps) {
  const formattedDate = task.createdAt.toLocaleDateString("ja-JP", {
    month: "short",
    day: "numeric",
  });

  const dueDateFormatted = task.dueDate?.toLocaleDateString("ja-JP", {
    month: "short",
    day: "numeric",
  });

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData(
      "application/json",
      JSON.stringify({
        taskId: task.id,
        fromColumnId: task.status,
      }),
    );
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing"
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-medium text-gray-900 text-sm leading-5">
          {task.title}
        </h3>
        <span
          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${priorityColors[task.priority]}`}
        >
          {priorityLabels[task.priority]}
        </span>
      </div>

      {task.description && (
        <p className="text-gray-600 text-sm mb-3 leading-5">
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>作成: {formattedDate}</span>
        {task.dueDate && (
          <span className="text-orange-600">期限: {dueDateFormatted}</span>
        )}
      </div>
    </div>
  );
}

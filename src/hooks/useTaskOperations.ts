import { useTransition } from "react";
import type { Board, Task, TaskStatus } from "@/types";

interface UseTaskOperationsProps {
  setBoard: React.Dispatch<React.SetStateAction<Board>>;
}

export function useTaskOperations({ setBoard }: UseTaskOperationsProps) {
  const [isPending, startTransition] = useTransition();

  const handleTaskAdded = (newTask: Task) => {
    setBoard((prevBoard) => ({
      ...prevBoard,
      columns: prevBoard.columns.map((column) =>
        column.id === newTask.status
          ? { ...column, tasks: [...column.tasks, newTask] }
          : column,
      ),
      updatedAt: new Date(),
    }));
  };

  const handleTaskMove = (
    taskId: string,
    fromColumnId: string,
    toColumnId: string,
  ) => {
    if (fromColumnId === toColumnId) return;

    startTransition(() => {
      setBoard((prevBoard) => {
        // 🔧 修正: columnsの完全なコピーを作成し、不変性を保つ
        const newColumns = prevBoard.columns.map((column) => {
          if (column.id === fromColumnId) {
            // fromColumnからタスクを削除
            const taskIndex = column.tasks.findIndex(
              (task) => task.id === taskId,
            );
            if (taskIndex === -1) return column;

            const newTasks = [...column.tasks];
            newTasks.splice(taskIndex, 1);

            return {
              ...column,
              tasks: newTasks,
            };
          } else if (column.id === toColumnId) {
            // toColumnにタスクを追加
            const sourceColumn = prevBoard.columns.find(
              (col) => col.id === fromColumnId,
            );
            const task = sourceColumn?.tasks.find((t) => t.id === taskId);
            
            if (!task) return column;

            const updatedTask = {
              ...task,
              status: toColumnId as TaskStatus,
              updatedAt: new Date(),
            };

            return {
              ...column,
              tasks: [...column.tasks, updatedTask],
            };
          }
          return column;
        });

        return {
          ...prevBoard,
          columns: newColumns,
          updatedAt: new Date(),
        };
      });
    });
  };

  return {
    isPending,
    handleTaskAdded,
    handleTaskMove,
  };
}
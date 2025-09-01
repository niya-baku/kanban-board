"use server";

import type { Board, Priority, Task, TaskStatus } from "@/types";

export interface TaskState {
  success?: boolean;
  error?: string;
  task?: Task;
}

export interface CreateTaskFormData {
  title: string;
  description?: string;
  priority: Priority;
  status: TaskStatus;
  dueDate?: string;
}

export async function createTask(
  _prevState: TaskState,
  formData: FormData,
): Promise<TaskState> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const priority = formData.get("priority") as Priority;
    const status = formData.get("status") as TaskStatus;
    const dueDate = formData.get("dueDate") as string;

    if (!title?.trim()) {
      return {
        success: false,
        error: "タスクのタイトルは必須です",
      };
    }

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description?.trim() || undefined,
      status,
      priority,
      createdAt: new Date(),
      updatedAt: new Date(),
      dueDate: dueDate ? new Date(dueDate) : undefined,
    };

    return {
      success: true,
      task: newTask,
    };
  } catch (_error) {
    return {
      success: false,
      error: "タスクの作成に失敗しました",
    };
  }
}

// タスク統計情報の型定義
interface TaskStats {
  total: number;
  todo: number;
  inProgress: number;
  done: number;
  completionRate: number;
}

// 非同期でタスク統計を取得する関数（Suspense + use()フック用）
export async function fetchTaskStats(board: Board): Promise<TaskStats> {
  // 実際のAPIコールをシミュレート（遅延追加）
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // 🔧 修正：実際のboard統計を計算
  const totalTasks = board.columns.reduce(
    (sum, column) => sum + column.tasks.length,
    0,
  );
  const todoTasks = board.columns.find((col) => col.id === "todo")?.tasks.length || 0;
  const inProgressTasks = board.columns.find((col) => col.id === "in_progress")?.tasks.length || 0;
  const doneTasks = board.columns.find((col) => col.id === "done")?.tasks.length || 0;
  const completionRate = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const calculatedStats: TaskStats = {
    total: totalTasks,
    todo: todoTasks,
    inProgress: inProgressTasks,
    done: doneTasks,
    completionRate,
  };

  return calculatedStats;
}

// タスクデータを非同期で取得する関数（use()フック用）
export async function fetchBoardData(
  boardId: string = "default-board",
): Promise<Board> {
  // APIコールをシミュレート
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // モックデータを返す
  return {
    id: boardId,
    title: "マイカンバンボード（非同期読み込み）",
    columns: [
      {
        id: "todo",
        title: "Todo",
        tasks: [
          {
            id: "async-task-1",
            title: "非同期で読み込まれたタスク",
            description:
              "このタスクはSuspenseとuse()フックで非同期読み込みされました",
            status: "todo",
            priority: "medium",
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        ],
      },
      {
        id: "in_progress",
        title: "In Progress",
        tasks: [],
      },
      {
        id: "done",
        title: "Done",
        tasks: [],
      },
    ],
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

export async function updateTaskStatus(
  taskId: string,
  newStatus: TaskStatus,
): Promise<TaskState> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500));

    return {
      success: true,
      task: {
        id: taskId,
        status: newStatus,
        updatedAt: new Date(),
      } as Task,
    };
  } catch (_error) {
    return {
      success: false,
      error: "タスクの更新に失敗しました",
    };
  }
}

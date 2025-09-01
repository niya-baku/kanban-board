"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { createTask, type TaskState } from "@/lib/actions";
import type { Task, TaskStatus } from "@/types";

interface AddTaskFormProps {
  status: TaskStatus;
  onTaskAdded?: (task: Task) => void;
  onCancel?: () => void;
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      {pending ? "作成中..." : "タスクを作成"}
    </button>
  );
}

export function AddTaskForm({
  status,
  onTaskAdded,
  onCancel,
}: AddTaskFormProps) {
  const initialState: TaskState = {};
  const [state, formAction] = useActionState(createTask, initialState);

  // useActionStateの状態変化を監視してタスク追加を通知
  useEffect(() => {
    if (state?.success && state.task && onTaskAdded) {
      onTaskAdded(state.task);
    }
  }, [state, onTaskAdded]);

  const handleAction = (formData: FormData) => {
    formData.set("status", status);
    formAction(formData);
  };

  return (
    <form action={handleAction} className="p-4 bg-gray-50 rounded-lg border">
      <div className="space-y-4">
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            タスクタイトル *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
            placeholder="タスクのタイトルを入力"
          />
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            説明
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
            placeholder="タスクの詳細説明（任意）"
          />
        </div>

        <div>
          <label
            htmlFor="priority"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            優先度
          </label>
          <select
            id="priority"
            name="priority"
            defaultValue="medium"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
          >
            <option value="low">低</option>
            <option value="medium">中</option>
            <option value="high">高</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="dueDate"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            期限日
          </label>
          <input
            type="date"
            id="dueDate"
            name="dueDate"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
          />
        </div>

        {state?.error && (
          <div className="text-red-600 text-sm bg-red-50 p-2 rounded">
            {state.error}
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <SubmitButton />
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-300 transition-colors"
            >
              キャンセル
            </button>
          )}
        </div>
      </div>
    </form>
  );
}

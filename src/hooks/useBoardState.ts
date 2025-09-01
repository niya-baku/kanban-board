import { useState } from "react";
import type { Board } from "@/types";

interface UseBoardStateProps {
  initialBoard?: Board;
}

export function useBoardState({ initialBoard }: UseBoardStateProps = {}) {
  const [board, setBoard] = useState<Board>(() => {
    if (initialBoard) return initialBoard;

    return {
      id: "default-board",
      title: "マイカンバンボード",
      columns: [
        {
          id: "todo",
          title: "Todo",
          tasks: [],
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
  });

  return { board, setBoard };
}
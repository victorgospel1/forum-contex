"use client";

import { voteComment } from "@/lib/forum";

export default function VoteButton({ id, votes }) {
  const vote = async () => {
    await voteComment(id);
    location.reload();
  };

  return <button>⬆ {votes}</button>;
}

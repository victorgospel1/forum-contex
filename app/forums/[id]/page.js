"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { getForum, getComments } from "@/lib/forum";
import CommentList from "@/components/CommentList";

export default function ForumDetailsPage() {
  const { id } = useParams();
  const [forum, setForum] = useState(null);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    getForum(id).then(setForum);
    getComments(id).then(setComments);
  }, [id]);

  if (!forum) return null;

  return (
    <ProtectedRoute>
      <div className="box">
        <h2>{forum.title}</h2>
        <p>{forum.content}</p>

        <CommentList comments={comments} />
      </div>
    </ProtectedRoute>
  );
}

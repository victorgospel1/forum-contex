"use client";

import VoteButton from "./VoteButton";

export default function CommentList({ comments }) {
  return (
    <>
      <h3>Comments</h3>
      {comments.map((c) => (
        <div key={c.id} className="comment">
          <p>{c.text}</p>
          <VoteButton id={c.id} votes={c.votes} />
        </div>
      ))}
    </>
  );
}

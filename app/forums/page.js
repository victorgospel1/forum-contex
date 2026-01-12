"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { getForums } from "@/lib/forum";
import Link from "next/link";

export default function ForumsPage() {
  const [forums, setForums] = useState([]);

  useEffect(() => {
    getForums().then(setForums);
  }, []);

  return (
    <ProtectedRoute>
      <div className="box">
        <h2>Forums</h2>

        {forums.map((f) => (
          <Link key={f.id} href={`/forums/${f.id}`}>
            <p className="item">{f.title}</p>
          </Link>
        ))}
      </div>
    </ProtectedRoute>
  );
}

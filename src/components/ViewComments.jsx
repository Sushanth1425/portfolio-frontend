import React, { useEffect, useState } from "react";
import api from "../utils/api";

const ViewComments = () => {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = async () => {
    try {
      const res = await api.get("/admin/comments", { withCredentials: true });
      setComments(res.data);
    } catch (err) {
      console.error("Error fetching comments", err);
    }
  };

  return (
    <div>
      <h2 className="font-bold text-4xl p-5">All Comments</h2>
      {comments.length === 0 ? (
        <p>No comments yet.</p>
      ) : (
        <table border="1" style={{ marginTop: "1rem", width: "100%" }}>
          <thead>
            <tr>
              <th>User</th>
              <th>Contact</th>
              <th>Comment</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {comments.map((c) => (
              <tr key={c._id}>
                <td>{c.username  || "Anonymous"}</td>
                <td>{c.contact || "—"}</td>
                <td>{c.comment}</td>
                <td>{c.postedAt ? new Date(c.postedAt).toLocaleString() : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ViewComments;
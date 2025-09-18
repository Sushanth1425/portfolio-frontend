import React, { useState, useEffect } from "react";
import api from "../utils/api";

const Comments = () => {
  const [comments, setComments] = useState([]);
  const [formData, setFormData] = useState({ username: "", comment: "", contact: "" });

  useEffect(() => { fetchComments(); }, []);

  const fetchComments = async () => {
    try {
      const res = await api.get("/comments");
      const sorted = [...res.data].sort((a,b)=> new Date(b.postedAt)- new Date(a.postedAt) );
      setComments(sorted.slice(0,3));
    } 
    catch (err) {
      console.error("Error fetching comments", err);
    }
  };

  const handleSubmit = async(e)=> {
    e.preventDefault();
    if (!formData.username || !formData.comment || !formData.contact) return;
    try {
      await api.post("/comments", formData);
      setFormData({ username: "", comment: "", contact: "" });
      fetchComments();
    } 
    catch (err) {
      console.error("Error adding comment", err);
    }
  };

  return (
    <section className="py-10">
      <h2 className="text-3xl font-bold text-center mb-20">Leave a Comment</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md mx-auto mb-10">
        <input type="text" placeholder="Your Name" value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} className="px-4 py-3 border rounded-lg dark:bg-gray-800" />
        <textarea placeholder="Your Comment" value={formData.comment} onChange={(e) => setFormData({ ...formData, comment: e.target.value })} className="px-4 py-3 border rounded-lg dark:bg-gray-800" />
        <input type="text" placeholder="Your Contact (Email/Phone)" value={formData.contact} onChange={(e) => setFormData({ ...formData, contact: e.target.value })} className="px-4 py-3 border rounded-lg dark:bg-gray-800" />
        <div className="text-center">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">Submit</button>
        </div>
      </form>

      {comments.length>0 && (
        <>
          <p className="text-center text-2xl pb-10">Recent Comments</p> 
          <div className="overflow-x-auto flex align-middle justify-center">
            <div className="flex gap-6 w-max px-2">
              {comments.map(c=>(
                <div key={c._id} className="min-w-[250px] max-w-sm bg-gray-100 dark:bg-gray-700 p-5 rounded-xl shadow flex-shrink-0">
                  <p className="font-semibold text-lg"> {c.username} </p>
                  <p className="mt-2">{c.comment}</p>
                  <p className="text-gray-400 mt-2 text-sm"> {c.contact} </p>
                  <p className="text-gray-500 text-xs mt-1"> {new Date(c.postedAt).toLocaleString()} </p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

    </section>
  );
};

export default Comments;
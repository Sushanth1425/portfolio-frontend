import React, { useEffect, useState } from "react";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";

const AllProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate= useNavigate()

  useEffect(() => { fetchProjects(); }, []);

  const fetchProjects = async () => {
    try {
      const res = await api.get("/projects/allProjects");
      setProjects(res.data);
    } 
    catch (err) {
      console.error("Error fetching all projects", err);
      setError("Failed to load projects.");
    } 
    finally {
      setLoading(false);
    }
  };

  const goBack=(e)=> {
    e.preventDefault()
    navigate('/')
  }

  if (loading) return <p className="text-center text-gray-500">Loading all projects...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <section className="py-15 p-10 ">
      <h2 className="text-3xl font-bold text-center mb-10">All Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
        {projects.map((p) => (
          <div key={p._id} className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-xl transition">
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm mt-2 mb-3">{p.projDesc}</p>
            <p className="text-xs text-gray-500 mb-4">Stack: {p.stackUsed}</p>
            <div className="flex gap-4">
              <a href={p.codeLink} className="text-blue-600 hover:underline" target="_blank" rel="noreferrer">Code</a>
              {p.liveLink!=='-' && <a href={p.liveLink} className="text-green-600 hover:underline" target="_blank" rel="noreferrer">Live</a>}
            </div>
          </div>
        ))}
      </div>
      <button onClick={goBack} > Go Back</button>
    </section>
  );
};

export default AllProjects;
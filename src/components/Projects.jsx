import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => { fetchProjects(); }, []);

  const fetchProjects = async () => {
    try {
      const res = await api.get("/display/project");
      setProjects(res.data);
    } 
    catch (err) {
      console.error("Error fetching projects", err);
      setError("Failed to load projects.");
    } 
    finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="text-center text-gray-500">Loading projects...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <section className="py-10">
      <h2 className="text-3xl font-bold text-center mb-20">Projects</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p) => (
          <div key={p._id} className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-xl transition transform hover:-translate-y-1">
            <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-3">{p.projDesc}</p>
            <p className="text-sm text-gray-500 mb-4">Tech: {p.stackUsed}</p>
            <div className="flex gap-6">
              <a href={p.codeLink} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">Code</a>
              {p.liveLink!=='-' && <a href={p.liveLink} target="_blank" rel="noreferrer" className="text-green-600 hover:underline">Live</a>}
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-10">
        <button onClick={() => navigate("/projects")} className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"> See More </button>
      </div>
    </section>
  );
};

export default Projects;
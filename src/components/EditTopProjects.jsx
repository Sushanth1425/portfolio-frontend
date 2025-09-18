import React, { useEffect, useState } from "react";
import api from "../utils/api";

const EditTopProjects = () => {
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({
    title: "",
    stackUsed: "",
    projDesc: "",
    codeLink: "",
    liveLink: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    stackUsed: "",
    projDesc: "",
    codeLink: "",
    liveLink: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await api.get("/display/project"); 
      setProjects(res.data);
    } catch (err) {
      console.error("Error fetching top projects", err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/topProject", newProject, { withCredentials: true });
      setNewProject({ title: "", stackUsed: "", projDesc: "", codeLink: "", liveLink: "" });
      fetchProjects();
    } catch (err) {
      console.error("Error adding top project", err);
    }
  };

  const startEdit = (proj) => {
    setEditingId(proj._id);
    setEditForm({
      title: proj.title,
      stackUsed: proj.stackUsed,
      projDesc: proj.projDesc,
      codeLink: proj.codeLink,
      liveLink: proj.liveLink,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ title: "", stackUsed: "", projDesc: "", codeLink: "", liveLink: "" });
  };

  const handleUpdate = async (id) => {
    try {
      setLoading(true);
      await api.put(`/admin/updateTopProject/${id}`, editForm, { withCredentials: true });
      setEditingId(null);
      fetchProjects();
    } catch (err) {
      console.error("Error updating top project", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/deleteTopProject/${id}`, { withCredentials: true });
      fetchProjects();
    } catch (err) {
      console.error("Error deleting top project", err);
    }
  };

  return (
    <div className="p-2">
      <h2 className='font-bold text-4xl p-5'>Edit Top Projects</h2>

      <form onSubmit={handleAdd}>
        <input type="text" placeholder="Title" value={newProject.title} onChange={(e) => setNewProject({ ...newProject, title: e.target.value })} />
        <input type="text" placeholder="Stack Used" value={newProject.stackUsed} onChange={(e) => setNewProject({ ...newProject, stackUsed: e.target.value })} />
        <input type="text" placeholder="Description" value={newProject.projDesc} onChange={(e) => setNewProject({ ...newProject, projDesc: e.target.value })} />
        <input type="text" placeholder="Code Link" value={newProject.codeLink} onChange={(e) => setNewProject({ ...newProject, codeLink: e.target.value })} />
        <input type="text" placeholder="Live Link" value={newProject.liveLink} onChange={(e) => setNewProject({ ...newProject, liveLink: e.target.value })} />
        <button type="submit">Add Project</button>
      </form>

      <table border="1" style={{ marginTop: "1rem" }}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Stack Used</th>
            <th>Description</th>
            <th>Code</th>
            <th>Live</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p._id}>
              <td>{editingId === p._id ? <input type="text" value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} /> : p.title}</td>
              <td>{editingId === p._id ? <input type="text" value={editForm.stackUsed} onChange={(e) => setEditForm({ ...editForm, stackUsed: e.target.value })} /> : p.stackUsed}</td>
              <td>{editingId === p._id ? <input type="text" value={editForm.projDesc} onChange={(e) => setEditForm({ ...editForm, projDesc: e.target.value })} /> : p.projDesc}</td>
              <td>{editingId === p._id ? <input type="text" value={editForm.codeLink} onChange={(e) => setEditForm({ ...editForm, codeLink: e.target.value })} /> : <a href={p.codeLink}>Code</a>}</td>
              <td>{editingId === p._id ? <input type="text" value={editForm.liveLink} onChange={(e) => setEditForm({ ...editForm, liveLink: e.target.value })} /> : <a href={p.liveLink}>Live</a>}</td>
              <td>
                {editingId === p._id ? (
                  <>
                    <button onClick={() => handleUpdate(p._id)}>{loading ? "Saving..." : "Save"}</button>
                    <button onClick={cancelEdit}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(p)}>Edit</button>
                    <button onClick={() => handleDelete(p._id)}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EditTopProjects;

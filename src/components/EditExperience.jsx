import React, { useEffect, useState } from "react";
import api from "../utils/api";

const EditExperience = () => {
  const [experiences, setExperiences] = useState([]);
  const [newExp, setNewExp] = useState({
    compName: "",
    role: "",
    logo: "",
    workDesc: "",
    startDate: "",
    endDate: "",
    roleType: "Internship"
  });

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      const res = await api.get("/display/experience");
      setExperiences(res.data);
    } catch (err) {
      console.error("Error fetching experience", err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/experience", newExp, { withCredentials: true });
      setNewExp({ compName: "", role: "", logo: "", workDesc: "", startDate: "", endDate: "", roleType: "Internship" });
      fetchExperiences();
    } catch (err) {
      console.error("Error adding experience", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/deleteExperience/${id}`, { withCredentials: true });
      fetchExperiences();
    } catch (err) {
      console.error("Error deleting experience", err);
    }
  };

  return (
    <div className="p-2">
      <h2 className='font-bold text-4xl p-5'>Edit Experience</h2>
      <form onSubmit={handleAdd}>
        <input placeholder="Company" value={newExp.compName} onChange={(e) => setNewExp({ ...newExp, compName: e.target.value })} />
        <input placeholder="Role" value={newExp.role} onChange={(e) => setNewExp({ ...newExp, role: e.target.value })} />
        <input placeholder="Logo URL" value={newExp.logo} onChange={(e) => setNewExp({ ...newExp, logo: e.target.value })} />
        <input placeholder="Work Desc" value={newExp.workDesc} onChange={(e) => setNewExp({ ...newExp, workDesc: e.target.value })} />
        <input type="date" value={newExp.startDate} onChange={(e) => setNewExp({ ...newExp, startDate: e.target.value })} />
        <input type="date" value={newExp.endDate} onChange={(e) => setNewExp({ ...newExp, endDate: e.target.value })} />
        <select value={newExp.roleType} onChange={(e) => setNewExp({ ...newExp, roleType: e.target.value })}>
          <option>Internship</option>
          <option>Full-Time</option>
        </select>
        <button type="submit">Add</button>
      </form>

      <ul className="p-4">
        {experiences.map((exp) => (
          <li key={exp._id}>
            {exp.compName} - {exp.role} ({exp.roleType})
            <button onClick={() => handleDelete(exp._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EditExperience;
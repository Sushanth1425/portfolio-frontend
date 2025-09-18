import React, { useEffect, useState } from "react";
import api from "../utils/api";

const EditEducation = () => {
  const [education, setEducation] = useState([]);
  const [newEdu, setNewEdu] = useState({
    institute: "",
    course: "",
    marks: "",
    logo: "",
    startYear: "",
    endYear: "",
  });

  useEffect(() => {
    fetchEducation();
  }, []);

  const fetchEducation = async () => {
    try {
      const res = await api.get("/display/education");
      setEducation(res.data);
    } catch (err) {
      console.error("Error fetching education", err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/education", newEdu, { withCredentials: true });
      setNewEdu({ institute: "", course: "", marks: "", marksType: "", logo: "", startYear: "", endYear: "" });
      fetchEducation();
    } catch (err) {
      console.error("Error adding education", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/deleteEducation/${id}`, { withCredentials: true });
      fetchEducation();
    } catch (err) {
      console.error("Error deleting education", err);
    }
  };

  return (
    <div className="p-2">
      <h2 className='font-bold text-4xl p-5'>Edit Education</h2>
      <form onSubmit={handleAdd}>
        <input placeholder="Institute" value={newEdu.institute} onChange={(e) => setNewEdu({ ...newEdu, institute: e.target.value })} />
        <input placeholder="Course" value={newEdu.course} onChange={(e) => setNewEdu({ ...newEdu, course: e.target.value })} />
        <input placeholder="Marks" value={newEdu.marks} onChange={(e) => setNewEdu({ ...newEdu, marks: e.target.value })} />
        <select value={newEdu.marksType} onChange={(e) => setNewEdu({ ...newEdu, marksType: e.target.value })}>
          <option value="">Select Type</option>
          <option value="%">%</option>
          <option value="CGPA">CGPA</option>
        </select>
        <input placeholder="Logo URL" value={newEdu.logo} onChange={(e) => setNewEdu({ ...newEdu, logo: e.target.value })} />
        <input type="text" value={newEdu.startYear} placeholder="Start Year" onChange={(e) => setNewEdu({ ...newEdu, startYear: e.target.value })} />
        <input type="text" value={newEdu.endYear} placeholder="End Year" onChange={(e) => setNewEdu({ ...newEdu, endYear: e.target.value })} />
        <button type="submit">Add</button>
      </form>

      <ul className="p-4">
        {education.map((edu) => (
          <li key={edu._id}>
            {edu.institute} - {edu.course} {edu.marks} % ({edu.startYear} - {edu.endYear})
            <button onClick={() => handleDelete(edu._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EditEducation;
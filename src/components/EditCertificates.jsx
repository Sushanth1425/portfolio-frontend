import React, { useEffect, useState } from "react";
import api from "../utils/api";

const EditCertificates = () => {
  const [certs, setCerts] = useState([]);
  const [newCert, setNewCert] = useState({ certiName: "", logo: "", link: "" });

  useEffect(() => {
    fetchCerts();
  }, []);

  const fetchCerts = async () => {
    try {
      const res = await api.get("/display/certificate");
      setCerts(res.data);
    } catch (err) {
      console.error("Error fetching certificates", err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/certificate", newCert, { withCredentials: true });
      setNewCert({ certiName: "", logo: "", link: "" });
      fetchCerts();
    } catch (err) {
      console.error("Error adding certificate", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/deleteCerti/${id}`, { withCredentials: true });
      fetchCerts();
    } catch (err) {
      console.error("Error deleting certificate", err);
    }
  };

  return (
    <div className="p-2">
      <h2 className='font-bold text-4xl p-5'>Edit Certificates</h2>
      <form onSubmit={handleAdd}>
        <input placeholder="Certificate Name" value={newCert.certiName} onChange={(e) => setNewCert({ ...newCert, certiName: e.target.value })} />
        <input placeholder="Logo URL" value={newCert.logo} onChange={(e) => setNewCert({ ...newCert, logo: e.target.value })} />
        <input placeholder="Link" value={newCert.link} onChange={(e) => setNewCert({ ...newCert, link: e.target.value })} />
        <button type="submit">Add</button>
      </form>

      <ul className="p-4">
        {certs.map((c) => (
          <li key={c._id}>
            {c.certiName} - <a href={c.link}>View</a>
            <button onClick={() => handleDelete(c._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EditCertificates;
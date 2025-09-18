import React, { useEffect, useState } from "react";
import api from "../utils/api";

const EditContact = () => {
  const [contacts, setContacts] = useState([]);
  const [newContact, setNewContact] = useState({
    mail: "",
    linkedIn: "",
    mobile: "",
    github: "",
  });

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const res = await api.get("/display/contact");
      setContacts(Array.isArray(res.data) ? res.data : [res.data]);
    } catch (err) {
      console.error("Error fetching contacts", err);
      setContacts([]); 
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/contact", newContact, { withCredentials: true });
      setNewContact({ mail: "", linkedIn: "", mobile: "", github: "" });
      fetchContacts();
    } catch (err) {
      console.error("Error adding contact", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/deleteContact/${id}`, { withCredentials: true });
      fetchContacts();
    } catch (err) {
      console.error("Error deleting contact", err);
    }
  };

  return (
    <div>
      <h2>Edit Contact</h2>
      <form onSubmit={handleAdd}>
        <input placeholder="Mail" value={newContact.mail} onChange={(e) => setNewContact({ ...newContact, mail: e.target.value })} />
        <input placeholder="LinkedIn" value={newContact.linkedIn} onChange={(e) => setNewContact({ ...newContact, linkedIn: e.target.value })} />
        <input placeholder="Mobile" value={newContact.mobile} onChange={(e) => setNewContact({ ...newContact, mobile: e.target.value })} />
        <input placeholder="GitHub" value={newContact.github} onChange={(e) => setNewContact({ ...newContact, github: e.target.value })} />
        <button type="submit">Add</button>
      </form>

      <ul>
        {contacts.length===0 ? ( <li>No contacts found</li>) : (
          contacts.map((c) => c? (
            <li key={c._id}>
              {c.mail || "No Mail"} | {c.mobile || "No Mobile"} | 
              <a href={c.github || "#"} target="_blank" rel="noreferrer">GitHub</a> | 
              <a href={c.linkedIn || "#"} target="_blank" rel="noreferrer">LinkedIn</a>
              <button onClick={() => handleDelete(c._id)} className="ml-2 text-red-500">Delete</button>
            </li>
          ) : null )
        )}
      </ul>

    </div>
  );
};

export default EditContact;
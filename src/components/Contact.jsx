import React, { useEffect, useState } from "react";
import api from "../utils/api";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

const Contact = () => {
  const [contact, setContact] = useState(null);
  const [resume, setResume]= useState(null)

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const res = await api.get('/display/contact');
        const res2= await api.get("/display/resume")
        setContact(res.data);
        setResume(res2.data)
      } 
      catch (err) {
        console.error("Error fetching contact", err);
      }
    };
    fetchContact();
  }, []);


  if (!contact) return null;

  return (
    <section className="py-12 px-6" id="contact">
      <h2 className="text-3xl font-bold text-center mb-8">Contact</h2>
      <div className="max-w-2xl mx-auto space-y-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <p className="flex items-center gap-3 text-lg"> <Mail className="w-5 h-5 text-blue-600" /> <a href={`mailto:${contact.mail}`}>{contact.mail}</a> </p>
        <p className="flex items-center gap-3 text-lg"> <Linkedin className="w-5 h-5 text-blue-500" />  <a href={contact.linkedIn} target="_blank" rel="noreferrer">{contact.linkedIn}</a></p>
        <p className="flex items-center gap-3 text-lg"> <Github className="w-5 h-5 text-gray-800 dark:text-gray-200" /> <a href={contact.github} target="_blank" rel="noreferrer">{contact.github}</a></p>
        <p className="flex items-center gap-3 text-lg"> <Phone className="w-5 h-5 text-green-600" /> {contact.mobile}</p>
        {resume && (
          <p className="flex items-center gap-3 text-lg ">
            <strong>Resume:</strong>{" "}
            <a href={resume.link} target="_blank" rel="noreferrer" className="px-4 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700 transition hover:underline">
              View / Download
            </a>
          </p>
        )}
      </div>
    </section>
  );
};

export default Contact;
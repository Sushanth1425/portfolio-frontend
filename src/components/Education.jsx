import React, { useEffect, useState } from "react";
import api from "../utils/api";

const Education = () => {
  const [edu, setEdu] = useState([]);

  useEffect(() => {
    api.get("/display/education")
      .then((res) => setEdu(res.data))
      .catch((err) => console.error("Error fetching education", err));
  }, []);

  return (
    <section className="py-10">
      <h2 className="text-3xl font-bold text-center mb-20">Education</h2>
      <div className="space-y-6">
        {edu.map((e) => (
          <div key={e._id} className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition">
            <div className="flex items-center gap-4">
              <img src={e.logo} alt={e.institute} className="w-12 h-12 object-contain" />
              <div>
                <h3 className="text-xl font-semibold">{e.institute}</h3>
                <p className="text-gray-600 dark:text-gray-300">{e.course} — {e.marks} {e.marksType}</p>
                <p className="text-sm text-gray-500">{e.startYear} - {e.endYear}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
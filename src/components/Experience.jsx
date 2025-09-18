import React, { useEffect, useState } from "react";
import api from "../utils/api";

const Experience = () => {
  const [exp, setExp] = useState([]);

  useEffect(() => {
    api.get("/display/experience")
      .then((res) => setExp(res.data))
      .catch((err) => console.error("Error fetching experience", err));
  }, []);

  return (
    <section className="py-10">
      <h2 className="text-3xl font-bold text-center mb-20">Experience</h2>
      <div className="space-y-6">
        {exp.map((ex) => (
          <div key={ex._id} className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition">
            <div className="flex items-center gap-4">
              <img src={ex.logo}  className="w-12 h-12 object-contain" />
              <div>
                <h3 className="text-lg font-semibold">{ex.role} - {ex.compName}</h3>
                <p className="text-sm text-gray-500">{ex.startDate} - {ex.endDate}</p>
              </div>
            </div>
            <p className="mt-3 text-gray-600 dark:text-gray-300">{ex.workDesc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
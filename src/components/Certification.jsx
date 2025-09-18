import React, { useEffect, useState } from "react";
import api from "../utils/api";

const Certification = () => {
  const [certs, setCerts] = useState([]);

  useEffect(() => {
    api.get("/display/certificate")
      .then((res) => setCerts(res.data))
      .catch((err) => console.error("Error fetching certificates", err));
  }, []);

  return (
    <section className="py-10 ">
      <h2 className="text-3xl font-bold text-center mb-20">Certifications</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {certs.map((c) => (
          <div key={c._id} className="p-6 bg-white dark:bg-gray-800 flex align-middle justify-center items-center rounded-xl shadow hover:shadow-lg transition">
            <div className="flex items-center gap-4">
              <img src={c.logo} className="rounded-sm h-20 object-contain" />
              <div>
                <h3 className="text-lg font-semibold mb-2">{c.certiName}</h3>
                <a href={c.link} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline"> View Certificate </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certification;

/* 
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
*/
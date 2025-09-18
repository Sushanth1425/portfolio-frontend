import React, { useEffect, useState } from 'react'
import api from '../utils/api';

const Skills = () => {
  const [skills, setSkills]= useState([])
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAll, setShowAll]= useState(false)

  useEffect(()=>{ fetchSkills() }, [])

  const fetchSkills = async()=>{
    setLoading(true)
    try {
      const res= await api.get('/display/skills')
      setSkills(res.data)
    } 
    catch (err) {
      console.error("Error fetching skills", err);
      setError("Failed to load skills.");
    } 
    finally{
      setLoading(false)
    }
  }

  if (loading) return <p className="text-center text-gray-500">Loading skills...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  const grouped= skills.reduce((acc,s)=>{
    acc[s.category]= acc[s.category] || []
    acc[s.category].push(s)
    return acc
  }, {})

  const frameworks= grouped['Languages & Frameworks'] || []

  return (
    <section className="">
      <h2 className="text-3xl font-bold text-center mb-20">Skills</h2>
      {!showAll ? (
        <>
          <div className='overflow-x-auto'>
            <div className='flex gap-6 animate-scroll'>
              {frameworks.map(skill=>(
                <div key={skill._id} className='flex-shrink-0 flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-xl transition transform hover:-translate-y-1'> 
                  <img src={skill.logo} alt={skill.skill} className="w-16 h-16 object-contain mb-4" />
                  <p className='text-lg font-medium text-gray-800 dark:text-gray-100' >{skill.skill}</p>
                </div>
              ))}
            </div>
          </div>

          <div className='text-center mt-16'>
            <button className='px-6 py-2 bg-blue-600 text-white font-bold rounded shadow hover:bg-blue-700' onClick={()=>setShowAll(true)}>View All Skills</button>
          </div>
        </>
      ) : (
        <>
          {Object.keys(grouped).map(cat=>(
            <div key={cat} className='mb-8'>
              <h3 className='text-2xl font-bold mb-4'> {cat} </h3>
              <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6'>
                {grouped[cat].map((skill)=>(
                  <div key={skill._id} className='flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-xl transition transform hover:-translate-y-1'>
                    <img src={skill.logo} alt={skill.skill} className="w-16 h-16 object-contain mb-4"/>
                    <p className="text-lg font-medium text-gray-800 dark:text-gray-100">{skill.skill}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className='text-center mt-16'>
            <button className='px-6 py-2 bg-blue-600 text-white font-bold rounded shadow hover:bg-blue-700' onClick={()=>setShowAll(false)}>Show Less</button>
          </div>
        </>
      )}
    </section>
  )
}

export default Skills
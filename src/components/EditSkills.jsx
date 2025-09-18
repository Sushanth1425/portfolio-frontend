import React, { useEffect, useState } from 'react'
import api from "../utils/api";


const EditSkills = () => {

  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState({ skill: "", logo: "", category: '' });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ skill: "", logo: "", category: '' });
  const [loading, setLoading] = useState(false);

  const categories= ["Languages & Frameworks", "Databases", "Concepts", "Tools", "Soft Skills" ]

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async ()=>{
    try{
      const res=  await api.get('/display/skills')
      setSkills(res.data)
    }
    catch(err){
      console.error("Error fetching skills", err);
    }
  }

  const handleAdd= async(e)=>{
    e.preventDefault();
    if (!newSkill.skill || !newSkill.logo || !newSkill.category) return
    try {
      await api.post('/admin/skills', newSkill, { withCredentials: true, } )  
      setNewSkill({ skill: "", logo: "", category: "" });
      fetchSkills();
    } 
    catch (err) {
      console.error("Error adding skill", err);
    }
  }

  const startEdit= (skill)=>{
    setEditingId(skill._id);
    setEditForm({ skill: skill.skill, logo: skill.logo, category: skill.category });
  }

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({ skill: "", logo: "", category: '' });
  };

  const handleUpdate = async(id)=>{
    try {
      setLoading(true);
      await api.put(`/admin/updateSkill/${id}`, editForm, { withCredentials: true});
      setEditingId(null);
      fetchSkills();
    } 
    catch (err) {
      console.error("Error updating skill", err);
    }
    finally{
      setLoading(false)
    }
  }

  const handleDelete= async(id)=>{
    try {
      await api.delete(`/admin/updateSkill/${id}`, {withCredentials: true})
      fetchSkills()
    } 
    catch (err) {
      console.error("Error deleting skill", err);
    }
  }

  return (
    <div className='p-10'>
      <h2 className='font-bold text-4xl'> EditSkills </h2>
      <form action="" onSubmit={handleAdd}>
        <input type="text" placeholder='Skill' value={newSkill.skill} onChange={(e)=>{setNewSkill({...newSkill, skill:e.target.value})}} />
        <input type="text" placeholder='Logo URL' value={newSkill.logo} onChange={(e)=>{setNewSkill({...newSkill, logo:e.target.value})}} />
        <select value={newSkill.category} onChange={(e)=> setNewSkill({...newSkill, category: e.target.value })}>
          <option value=''>Select Category</option>
          {categories.map((c)=>(
            <option key={c} value={c}> {c} </option>
          ))}
        </select>
        <button type='submit'>Add</button>
      </form>
      <table border='1' style={{marginTop: '1rem'}}>
        <thead>
          <tr>
            <th></th>
            <th>Skill</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {skills.map((s)=>(
            <tr key={s._id}> 
              <td>
                {editingId===s._id? ( <input type='text' value={editForm.logo} onChange={(e)=> setEditForm({...editForm, logo: e.target.value})}/>): <img src={s.logo} width={40} />}
              </td>
              <td>
                {editingId===s._id? ( <input type='text' value={editForm.skill} onChange={(e)=> setEditForm({...editForm, skill: e.target.value})}/>): s.skill}
              </td>
              <td>
                {editingId===s._id? (
                  <select value={editForm.category} onChange={(e)=> setEditForm({...editForm, category: e.target.value})}>
                    {categories.map((c)=>(
                      <option key={c} value={c}> {c} </option>
                    ))}
                  </select>
                ) : s.category}
              </td>
              <td>
                {editingId===s._id? ( <>
                  <button onClick={()=> handleUpdate(s._id)}> {loading? 'Saving...' : 'Save'} </button>
                  <button onClick={cancelEdit}>Cancel</button>
                  </> ) : (
                    <>
                      <button onClick={() => startEdit(s)}>Edit</button>
                      <button onClick={() => handleDelete(s._id)}>Delete</button>
                    </>
                  )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default EditSkills
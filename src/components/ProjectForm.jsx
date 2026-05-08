import React, { useState } from 'react';

const ProjectForm = ({ addProject }) => {
  const [formData, setFormData] = useState({ title: '', description: '', category: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.category) return alert("Fill required fields");
    addProject(formData);
    setFormData({ title: '', description: '', category: '' });
  };

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h3>Add New Project</h3>
      <input 
        type="text" placeholder="Project Title" value={formData.title} 
        onChange={(e) => setFormData({...formData, title: e.target.value})} 
      />
      <select 
        value={formData.category} 
        onChange={(e) => setFormData({...formData, category: e.target.value})}
      >
        <option value="">Select Category</option>
        <option value="Web Design">Web Design</option>
        <option value="Mobile App">Mobile App</option>
      </select>
      <textarea 
        placeholder="Description" value={formData.description} 
        onChange={(e) => setFormData({...formData, description: e.target.value})} 
      />
      <button type="submit">Submit Project</button>
    </form>
  );
};

export default ProjectForm;
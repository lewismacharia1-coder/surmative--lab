import React, { useState } from "react";
import "./App.css";
import ProjectList from "./components/ProjectList.jsx";
import ProjectForm from "./components/ProjectForm.jsx";
import SearchBar from "./components/SearchBar.jsx";

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: "Agency Website", description: "Modern React landing page.", category: "Web Design" },
    { id: 2, title: "Health Tracker", description: "Mobile-first wellness app.", category: "Mobile App" }
  ]);
  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (newProject) => {
    const projectWithId = { ...newProject, id: Date.now() };
    setProjects([projectWithId, ...projects]);
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <header className="app-header">
        <h1>Creative Portfolio Showcase</h1>
        <SearchBar setSearchTerm={setSearchTerm} />
      </header>
      <main className="app-content">
        <ProjectForm addProject={addProject} />
        <hr />
        <ProjectList projects={filteredProjects} />
      </main>
    </div>
  );
}

export default App;
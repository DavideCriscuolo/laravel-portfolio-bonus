import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

export default function Home() {
  const [projects, setProjects] = useState([]);

  function gnrProjects() {
    fetch("http://127.0.0.1:8000/api/projects")
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setProjects(data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  useEffect(() => {
    gnrProjects();
  }, []);

  return (
    <main className="py-5">
      <div className="container">
        <div className="row">
          {projects.map((project) => {
            return (
              <div key={project.id} className="col">
                <div className="card h-100">
                  <div className="card-body">
                    <h4 className="card-title">{project.title}</h4>
                    <p className="card-text">
                      {project.content.slice(0, 90)} ecc...
                    </p>
                  </div>
                  <NavLink to={`project/${project.id}`}>
                    Vai al singolo progetto
                  </NavLink>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

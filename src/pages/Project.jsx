import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";

export default function Project() {
  const [project, setProject] = useState({});
  const { id } = useParams();

  function gnrProject() {
    fetch(`http://127.0.0.1:8000/api/project/${id}`)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        console.log(data);
        setProject(data.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }
  useEffect(() => {
    gnrProject();
  }, []);

  return (
    <main>
      <h1>{project.title}</h1>
      <p>{project.content}</p>
      <NavLink to={"/"}>Torna ai progetti</NavLink>
    </main>
  );
}

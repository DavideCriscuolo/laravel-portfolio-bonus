import { useEffect, useState } from "react";

export default function Home() {
  const [projects, setProjects] = useState([]);

  function gnrProjects() {
    fetch("http://127.0.0.1:8000/api/projects")
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setProjects(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  useEffect(gnrProjects, []);

  return (
    <main>
      <div className="container"></div>
    </main>
  );
}

import { projects } from "../data";

export default function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      {projects.map((project) => (
        <article className="row" key={project.name}>
          <h3>{project.name}</h3>
          <div>
            <p>{project.description}</p>
            <p className="muted">{project.tech}</p>
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer">View code</a>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}

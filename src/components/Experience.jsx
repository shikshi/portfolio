import { experience } from "../data";

export default function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {experience.map((job) => (
        <article className="row" key={job.company}>
          <p className="muted">{job.dates}</p>
          <div>
            <h3>{job.role}, {job.company}</h3>
            <ul>
              {job.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <p className="muted">{job.tech}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

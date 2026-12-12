import { education } from "../data";

export default function Education() {
  return (
    <section id="education">
      <h2>Education</h2>
      {education.map((item) => (
        <div key={item.title}>
          <h3>{item.title}</h3>
          <p className="muted">{item.place}</p>
        </div>
      ))}
    </section>
  );
}

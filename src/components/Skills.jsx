import { skills } from "../data";

export default function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      {Object.entries(skills).map(([group, items]) => (
        <div className="row" key={group}>
          <h3>{group}</h3>
          <ul className="chips">
            {items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      ))}
    </section>
  );
}

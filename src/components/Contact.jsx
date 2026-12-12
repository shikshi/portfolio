import { profile } from "../data";

export default function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <h2>Let's work together</h2>
        <p>I'm looking for an entry-level role in software development.</p>
        <a className="button" href={`mailto:${profile.email}`}>Email me</a>
      </div>
    </footer>
  );
}

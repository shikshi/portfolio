import { profile } from "../data";

export default function Hero() {
  return (
    <header className="hero">
      <div className="wrap">
        <h1>{profile.role}</h1>
        <p>{profile.intro}</p>
        <a className="button" href="#projects">See my projects</a>
        <a className="button outline" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </header>
  );
}

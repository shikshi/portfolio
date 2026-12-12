import { profile } from "../data";

export default function Navbar() {
  return (
    <nav className="navbar">
      <strong>{profile.name}</strong>
      <div>
        {["Experience", "Projects", "Skills", "Contact"].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>
        ))}
      </div>
    </nav>
  );
}

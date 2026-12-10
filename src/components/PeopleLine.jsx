/* People pegged to a washing line. Shows the photo when there is one, a line-art placeholder otherwise. */
function Person({ name, role, photo, bio }) {
  return (
    <li>
      <svg width="16" height="42" viewBox="0 0 24 64" aria-hidden="true"><use href="#g-peg" /></svg>
      <div className="card">
        <div className="avatar">
          {photo
            ? <img src={photo} alt={name} loading="lazy" width="640" height="640" />
            : <svg width="40%" viewBox="0 0 120 120" role="img" aria-label={`Photo of ${name} to come`}><circle cx="60" cy="44" r="22" className="c-fill c-line" /><path className="c-fill c-line" d="M18 118 C20 86 38 72 60 72 C82 72 100 86 102 118 Z" /></svg>}
        </div>
        <b>{name}</b>
        <span className="role">{role}</span>
        {bio && <span className="bio">{bio}</span>}
      </div>
    </li>
  );
}

export default function PeopleLine({ people, className = "" }) {
  return (
    <div className="story-line">
      <svg className="rope2" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true"><path className="rope" d="M0 8 Q500 40 1000 8" /></svg>
      <ul className={"pegs team-pegs " + className}>
        {people.map(p => <Person key={p.name + p.role} {...p} />)}
      </ul>
    </div>
  );
}

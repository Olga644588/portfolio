export default function ProjectList({ projects }) {
  if (projects.length === 0) return <p className="empty">Ничего не найдено.</p>;

  return (
    <div className="project-grid">
      {projects.map((p) => (
        <div className="project-card" key={p.id}>
          <img src={p.img} alt={p.name} />
        </div>
      ))}
    </div>
  );
}

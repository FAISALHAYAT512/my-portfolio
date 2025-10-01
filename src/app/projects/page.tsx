export default function ProjectsPage() {
  const projects = [
    { title: "Project 91", url: "https://project-91-rscx-git-master-faisal-hayats-projects.vercel.app" },
    { title: "Project 90", url: "https://project-90-git-master-faisal-hayats-projects.vercel.app" },
    { title: "Project 89", url: "https://project-89-git-master-faisal-hayats-projects.vercel.app" },
    { title: "Project 87", url: "https://project-87-git-master-faisal-hayats-projects.vercel.app" },
    { title: "Project 86", url: "https://project-86-git-master-faisal-hayats-projects.vercel.app" },
  ];

  return (
    <section className="projects">
      <h2>My Projects</h2>
      <div className="project-grid">
        {projects.map((p, i) => (
          <div className="project-card" key={i}>
            <a href={p.url} target="_blank">{p.title}</a>
          </div>
        ))}
      </div>
    </section>
  );
}

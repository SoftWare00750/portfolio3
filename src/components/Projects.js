import React from "react";
import projects, { latestProject } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 id="project-title" className="section-title">
          Featured Projects
        </h2>

        {/* ── LATEST PROJECT ── */}
        <div className="latest-project">
          <h3 className="latest-heading">Latest Project</h3>
          <div className="projects-grid latest-grid">
            <div className="project-card">
              <div className="project-media">
                <img src={latestProject.image} alt={latestProject.title} />
              </div>
              <div className="project-box">
                <div className="project-body">
                  <h3>{latestProject.title}</h3>
                  <p>{latestProject.desc}</p>
                  <div className="tech-list">
                    {latestProject.tech.map((t) => <span key={t} className="tech">{t}</span>)}
                  </div>
                  <button className="link-button" onClick={() => window.open(latestProject.link, "_blank", "noopener,noreferrer")}>
                    View Site
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="projects-grid">
          {projects.map((p) => (
            <div key={p.id} className="project-card">
              <div className="project-media">
                <img src={p.image} alt={p.title} />
              </div>
              <div className="project-box">
                <div className="project-body">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="tech-list">
                    {p.tech.map((t) => (
                      <span key={t} className="tech">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    className="link-button"
                    onClick={() => window.open(p.link, "_blank", "noopener,noreferrer")}
                  >
                    View Site
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

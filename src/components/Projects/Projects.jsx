import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { useContent } from "../../contexts/ContentContext";
import styles from "./Projects.module.css";

export default function Projects({ commercial = false }) {
  const { content } = useContent();
  const projects = commercial ? content.commercialProjects : content.projects;

  return (
    <section className={styles.container} id={commercial ? "projects" : "personal-projects"}>
      <h2 className={styles.title}>
        {commercial ? "Коммерческие проекты" : "Другие проекты с открытым кодом"}
      </h2>
      <div className={styles.grid}>
        {projects.map((project) => (
          <article key={project.id} className={styles.card}>
            <h3 className={styles.cardTitle}>{project.title}</h3>
            {project.status && <p className={styles.status}>{project.status}</p>}
            <p className={styles.description}>{project.description}</p>
            <ul className={styles.tech} aria-label="Технологии и направления работы">
              {project.technologies.map((tech) => <li key={tech}>{tech}</li>)}
            </ul>
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className={styles.link}
                 aria-label={`${project.linkLabel || "Открыть код"} — ${project.title}`}>
                {project.linkLabel || "Открыть код"} <FiArrowUpRight aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

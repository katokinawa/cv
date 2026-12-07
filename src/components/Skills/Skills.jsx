import React from "react";
import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiRedux,
  SiReactrouter,
  SiNextdotjs,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPhp,
  SiGit,
  SiWebpack,
  SiGithub,
  SiNpm,
  SiYarn,
  SiPostman,
  SiNginx,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import { FaServer, FaDatabase, FaTerminal } from "react-icons/fa";
import { useContent } from "../../contexts/ContentContext";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import styles from "./Skills.module.css";

const SKILL_ICONS = {
  React: SiReact,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  HTML5: SiHtml5,
  CSS3: SiCss3,
  Redux: SiRedux,
  "React Router": SiReactrouter,
  "Next.js": SiNextdotjs,
  Vite: SiVite,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  MongoDB: SiMongodb,
  Mongoose: FaDatabase,
  MySQL: SiMysql,
  PHP: SiPhp,
  Git: SiGit,
  GitHub: SiGithub,
  Webpack: SiWebpack,
  npm: SiNpm,
  yarn: SiYarn,
  Postman: SiPostman,
  Nginx: SiNginx,
  Bash: FaTerminal,
  MODX: FaServer,
  "1С-Битрикс": FaServer,
};

function Skills() {
  const { content } = useContent();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      ref={ref}
      className={`${styles.container} scroll-animate ${
        isVisible ? "visible" : ""
      }`}
      id="skills"
    >
      <h2 className={styles.title}>Навыки</h2>
      <div className={styles.grid}>
        {[
          ["Интерфейсы", content.skills.frontend],
          ["Backend", content.skills.backend],
          ["Инструменты", content.skills.tools],
          ["Хостинг и CMS", content.skills.hosting],
        ].map(([label, skills]) => (
          <div className={styles.category} key={label}>
            <h3 className={styles.categoryTitle}>{label}</h3>
            <ul className={styles.skillsList}>
              {skills.map((skill) => {
                const Icon = SKILL_ICONS[skill] || VscCode;
                return (
                  <li key={skill} className={styles.skill}>
                    <Icon className={styles.skillIcon} aria-hidden="true" />
                    <span className={styles.skillName}>{skill}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;

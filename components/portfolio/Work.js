import styles from "@/styles/Portfolio.module.css";
import Image from "next/image";

const projects = [
  {
    title: "Project Alpha",
    description: "A mobile app for task management, designed to boost productivity for creative professionals.",
    tags: ["UI/UX", "Mobile App", "Productivity"],
    image: "/images/1.webp",
  },
  {
    title: "Project Beta",
    description: "A responsive website for a sustainable fashion brand, focusing on a clean and immersive shopping experience.",
    tags: ["Web Design", "E-commerce", "Branding"],
    image: "/images/2.webp",
  },
  {
    title: "Project Gamma",
    description: "An interactive data visualization tool for a fintech startup, making complex financial data accessible.",
    tags: ["Data Viz", "Fintech", "Dashboard"],
    image: "/images/3.webp",
  },
  {
    title: "Project Delta",
    description: "A fresh take on a music streaming service, with a focus on social features and discovery.",
    tags: ["UI/UX", "Mobile App", "Social"],
    image: "/images/4.webp",
  },
  {
    title: "Project Epsilon",
    description: "An immersive AR experience for a museum exhibit, bringing history to life.",
    tags: ["AR", "Mobile", "EdTech"],
    image: "/images/5.webp",
  },
  {
    title: "Project Zeta",
    description: "A branding and identity system for a new co-working space in the heart of the city.",
    tags: ["Branding", "Identity", "Marketing"],
    image: "/images/6.webp",
  },
];

export default function Work() {
  return (
    <section id="work" className={styles.section}>
      <h2>Selected Work</h2>
      <div className={styles.projectGrid}>
        {projects.map((project, index) => (
          <div className={styles.projectCard} key={index}>
            <div className={styles.projectImage}>
              <Image src={project.image} alt={project.title} width={400} height={300} style={{objectFit: "cover"}}/>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className={styles.tags}>
              {project.tags.map((tag, i) => (
                <span className={styles.tag} key={i}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

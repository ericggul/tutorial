import styles from "@/styles/Portfolio.module.css";

export default function About() {
  return (
    <section id="about" className={`${styles.section} ${styles.about}`}>
      <h2>About Me</h2>
      <p>
        I&apos;m a junior designer with two years of experience, passionate about creating intuitive and beautiful user experiences. I thrive in fast-paced environments and enjoy turning complex problems into simple, elegant solutions.
      </p>
    </section>
  );
}

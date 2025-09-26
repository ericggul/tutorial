import styles from "@/styles/Portfolio.module.css";

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <h2>Get In Touch</h2>
      <div className={styles.contactLinks}>
        <a href="mailto:hello@johndoe.com">Email</a>
        <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="#" target="_blank" rel="noopener noreferrer">Dribbble</a>
      </div>
    </section>
  );
}

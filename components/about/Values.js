import styles from "@/styles/About.module.css";

const values = [
    {
        title: "Innovation",
        description: "We constantly seek new and better ways to solve problems."
    },
    {
        title: "Customer Focus",
        description: "Our users are at the heart of everything we build."
    },
    {
        title: "Integrity",
        description: "We believe in being honest and transparent in all our interactions."
    },
    {
        title: "Collaboration",
        description: "We achieve more when we work together as a team."
    }
]

export default function Values() {
  return (
    <section className={styles.section}>
      <h2>Our Values</h2>
      <ul className={styles.valuesList}>
        {values.map((value, index) => (
            <li key={index}>
                <strong>{value.title}:</strong> {value.description}
            </li>
        ))}
      </ul>
    </section>
  );
}

import Image from "next/image";
import styles from "@/styles/About.module.css";

const teamMembers = [
  {
    name: "Jane Doe",
    role: "CEO & Founder",
    imgSrc: "https://via.placeholder.com/150",
  },
  {
    name: "John Smith",
    role: "CTO",
    imgSrc: "https://via.placeholder.com/150",
  },
  {
    name: "Emily White",
    role: "Lead Designer",
    imgSrc: "https://via.placeholder.com/150",
  },
  {
    name: "Michael Brown",
    role: "Lead Engineer",
    imgSrc: "https://via.placeholder.com/150",
  },
];

export default function Team() {
  return (
    <section className={styles.section}>
      <h2>Our Team</h2>
      <div className={styles.teamGrid}>
        {teamMembers.map((member, index) => (
          <div className={styles.teamMember} key={index}>
            <Image src={member.imgSrc} alt={`${member.name}`} width={150} height={150} />
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

import Head from "next/head";
import styles from "@/styles/About.module.css";
import Header from "@/components/about/Header";
import Mission from "@/components/about/Mission";
import Team from "@/components/about/Team";
import Values from "@/components/about/Values";

export default function About() {
  return (
    <>
      <Head>
        <title>About Us | Our Company</title>
        <meta
          name="description"
          content="Learn more about our company, our mission, and our team."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className={styles.container}>
        <main className={styles.main}>
          <Header />
          <Mission />
          <Team />
          <Values />
        </main>
      </div>
    </>
  );
}

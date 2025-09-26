import Head from "next/head";
import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Portfolio.module.css";
import Header from "@/components/portfolio/Header";
import About from "@/components/portfolio/About";
import Work from "@/components/portfolio/Work";
import Contact from "@/components/portfolio/Contact";
import Footer from "@/components/portfolio/Footer";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Portfolio() {
  return (
    <>
      <Head>
        <title>John Doe | Product Designer</title>
        <meta name="description" content="Portfolio of John Doe, a product designer based in Silicon Valley." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className={`${styles.container} ${geistSans.variable} ${geistMono.variable}`}>
        <main className={styles.main}>
          <Header />
          <About />
          <Work />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

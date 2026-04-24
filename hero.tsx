"use client";

import Image from "next/image";
import styles from "./Hero.module.css";
import Navbar from "./navbar";

const posters = [
  "https://image.tmdb.org/t/p/w300/1E5baAaEse26fej7uHcjOgEE2t2.jpg",
  "https://image.tmdb.org/t/p/w300/rktDFPbfHfUbArZ6OOOKsXcv0Bm.jpg",
  "https://image.tmdb.org/t/p/w300/9n2tJBplPbgR2ca05hS5CKXwP2c.jpg",
  "https://image.tmdb.org/t/p/w300/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg",
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      
      {/* BACKDROP */}
      <div className={styles.backdrop}>
        <div className={styles.posterGrid}>
          {Array(5)
            .fill(posters)
            .flat()
            .map((src, i) => (
              <Image
                key={i}
                src={src}
                alt="movie poster"
                width={300}
                height={450}
                className={styles.poster}
              />
            ))}
        </div>
      </div>

      {/* OVERLAY */}
      <div className={styles.overlay} />

      {/* CONTENT */}
      <div className={styles.content}>
        <h1 className={styles.heading}>
          Unlimited movies, TV shows, and more
        </h1>

        <h2 className={styles.subheading}>
          Watch anywhere. Cancel anytime.
        </h2>

        <p className={styles.cta}>
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        <div className={styles.emailForm}>
          <input
            type="email"
            placeholder="Email address"
            className={styles.input}
          />

          <button className={styles.button}>
            Get Started <span>›</span>
          </button>
        </div>
      </div>
      <Navbar/>
    </section>
  );
}
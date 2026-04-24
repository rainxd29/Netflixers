import styles from "./Navbar.module.css";
export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      {/* Netflix Logo */}
      <div className={styles.logo}>
        <svg viewBox="0 0 111 30" className={styles.logoSvg} aria-label="Netflix">
          <path
            fill="#e50914"
            d="M105.06 0l-9.54 27.25c-.8-3.62-1.62-7.23-2.42-10.85L99.5 0h-8.08L87.4 9.8 83.9 0h-8.44l6.68 16.03L75.48 30h8.06l4.18-10.38L90.78 30h8.44l-4.4-10.4L101 0h4.06zM64.6 0v30h7.7V0h-7.7zM37.86 0v30h7.7V7.77L56.68 30h7.27V0h-7.7v22.23L44.84 0h-6.98zM0 0v30h21.34v-6.65H7.7V0H0zm27.78 0v30h7.7V0h-7.7z"
          />
        </svg>
      </div>

      {/* Right side controls */}
      <div className={styles.right}>
        <select className={styles.languageSelect} defaultValue="en">
          <option value="en">English</option>
          <option value="fil">Filipino</option>
        </select>
        <a href="/login" className={styles.signInBtn}> 
          Sign In
          <Navbar/>
         </a>
         
      </div>
    </nav>
  );
}

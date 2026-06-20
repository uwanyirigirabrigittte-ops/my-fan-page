import Link from "next/link";
import styles from "./Nav.module.css";

export default function Nav() {
  return (
    <nav style={{ display: "flex", gap: "16px", marginBottom: "1rem"}}>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/feedback">Feedback</Link>
    </nav>
  );
}

import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export default function Header() {
  return (
    <header className="mb-14">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-xl font-heading">
          ¿Qué Regalar?
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}

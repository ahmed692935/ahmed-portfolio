import { profile } from "../../data/portfolio";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line px-6 py-8 text-center text-sm text-mist">
      © {new Date().getFullYear()} {profile.name}
    </footer>
  );
}

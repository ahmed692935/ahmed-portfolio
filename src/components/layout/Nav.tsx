import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { profile } from "../../data/portfolio";
import { ease } from "../../lib/motion";

const links = ["about", "skills", "projects", "journey", "contact"];

export default function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document
      .querySelectorAll("section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div style={{ scaleX }} className="h-1 origin-left bg-ember" />

      <motion.nav
        layoutRoot
        aria-label="Main"
        initial={{ y: -90 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.4 }}
        className="mx-auto mt-4 flex w-[calc(100%-2rem)] max-w-4xl items-center justify-between rounded-3xl border border-line bg-ink/80 px-5 py-2.5 backdrop-blur-md"
      >
        <a href="#home" className="font-display font-extrabold lg:text-lg">
          {profile.name}
        </a>

        <div className="hidden md:flex">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link}`}
              aria-current={active === link ? "true" : undefined}
              className={`relative rounded-full px-3 py-2 text-sm font-semibold capitalize transition-colors lg:px-4 ${
                active === link ? "text-ink" : "text-mist hover:text-paper"
              }`}
            >
              {active === link && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-ember"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative">{link}</span>
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="cursor-pointer rounded-full px-3 py-2 text-sm font-semibold md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mx-4 mt-2 rounded-3xl border border-line bg-panel p-4 md:hidden"
          >
            {links.map((link, i) => (
              <motion.a
                key={link}
                href={`#${link}`}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="block px-3 py-3 font-display text-2xl font-bold capitalize"
              >
                {link}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

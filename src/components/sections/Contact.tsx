import { useState } from "react";
import { motion } from "motion/react";
import { profile, socials } from "../../data/portfolio";
import Magnetic from "../ui/Magnetic";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <Section
      id="contact"
      shape="hi"
      side={0.72}
      title="Got an idea? Let’s build it."
    >
      <Reveal>
        <p className="max-w-md text-lg leading-relaxed text-mist">
          Tell me what you’re building and who it’s for. A rough idea is plenty
          to start with.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Magnetic href={`mailto:${profile.email}`} primary>
            Email me
          </Magnetic>
          <motion.button
            type="button"
            onClick={copyEmail}
            whileTap={{ scale: 0.94 }}
            className="cursor-pointer rounded-full border border-line bg-ink/60 px-6 py-3.5 text-sm font-semibold hover:border-ice sm:text-base"
          >
            <span aria-live="polite">
              {copied ? "Email copied" : "Copy my email"}
            </span>
          </motion.button>
        </div>

        <p className="mt-6 break-all text-mist">{profile.email}</p>

        <ul className="mt-12 flex flex-wrap gap-8">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="group relative pb-1 text-lg font-semibold"
              >
                {social.label}
                <span className="absolute bottom-0 left-0 h-0.5 w-full origin-right scale-x-0 bg-ember transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

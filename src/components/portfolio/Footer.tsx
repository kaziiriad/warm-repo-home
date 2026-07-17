import { social } from "@/content/site";
import { profile } from "@/content/site";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border">
      <div className="section-container py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-sm text-foreground">
              <span className="text-primary">~/</span>
              {profile.shortName.toLowerCase()} · portfolio
            </p>
            <p className="mt-1 text-xs text-muted-foreground italic">
              Building robust systems that scale, one commit at a time.
            </p>
          </div>
          <ul className="flex flex-wrap items-center gap-3 text-xs">
            {social.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target={link.kind === "email" ? undefined : "_blank"}
                  rel={link.kind === "email" ? undefined : "noopener noreferrer"}
                  className="font-mono text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.kind}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-6 font-mono text-[11px] text-muted-foreground">
          © {year} {profile.name} · built with vite + react + tailwind ·{" "}
          <span className="text-primary">monitoring: live</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
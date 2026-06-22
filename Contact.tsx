import { profile } from "@/lib/data";
import { DecryptText } from "./Fx";
import { Mail, Phone, Linkedin, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const channels = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone / WhatsApp", value: profile.phone, href: `https://wa.me/919121458646` },
    { icon: Linkedin, label: "LinkedIn", value: "in/intiaz-shaik", href: profile.linkedin },
  ];

  return (
    <section id="contact" className="relative py-28 md:py-40 overflow-hidden scanlines">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: `url(${profile.bgBeam})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-[#05070A]/70 to-[#05070A]/90" />

      <div className="relative z-10 container">
        <div className="flex items-center gap-4 mb-10">
          <span className="hud-tag">// SEC.06</span>
          <span className="h-px flex-1 max-w-[140px] bg-border" />
          <span className="hud-muted">OPEN CHANNEL</span>
        </div>

        <DecryptText
          as="h2"
          text="LET'S TALK SECURITY"
          className="block font-display text-[clamp(2.2rem,8vw,6rem)] font-bold uppercase tracking-tight text-bone leading-[0.95]"
        />
        <p className="reveal mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
          Open to full-time roles, mentorship, workshops, and CTF collaboration. The fastest way to
          reach me is email or LinkedIn — I reply to every serious message.
        </p>

        <div className="mt-12 grid sm:grid-cols-3 gap-4 max-w-3xl">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="reveal group rounded-lg border border-border bg-[#070A0F]/80 backdrop-blur-sm p-5 transition-colors hover:border-signal/50"
            >
              <div className="flex items-center justify-between mb-4">
                <c.icon size={20} className="text-signal" />
                <ArrowUpRight
                  size={18}
                  className="text-muted-foreground group-hover:text-signal group-hover:rotate-45 transition-all"
                />
              </div>
              <div className="hud-muted normal-case tracking-normal">{c.label}</div>
              <div className="text-bone mt-1 font-medium break-all">{c.value}</div>
            </a>
          ))}
        </div>

        <div className="mt-16">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-3 rounded-full bg-signal px-8 py-4 text-base font-semibold text-ink transition-transform active:scale-[0.97]"
          >
            <Mail size={18} />
            Start a conversation
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src={profile.logo} alt="logo" className="h-7 w-7 object-contain" />
          <span className="font-display font-semibold text-bone text-sm">
            <span className="text-signal">//</span> INTIAZ SHAIK
          </span>
        </div>
        <div className="hud-muted normal-case tracking-normal text-center">
          © {new Date().getFullYear()} Intiaz Shaik · Cyber Security · {profile.location}
        </div>
        <div className="hud-tag">DESIGNED &amp; SECURED</div>
      </div>
    </footer>
  );
}

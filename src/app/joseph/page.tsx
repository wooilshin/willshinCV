import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Joseph Chun",
  description:
    "Joseph Chun leads research at Student B's Creative Lab, exploring network science and multi-agent systems.",
};

const education = [
  {
    school: "University of Maryland",
    detail: "Ph.D. in Electrical Engineering",
  },
];

const experience = ["Former Researcher at Samsung Electronics"];

const research = ["Game Theory and Network Science", "Multi-Agent Systems"];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 border-b border-line pb-1.5 text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
      {children}
    </h2>
  );
}

export default function JosephPage() {
  return (
    <div className="cv-page min-h-full">
      <main className="animate-rise mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <header className="mb-8 border-b border-foreground/15 pb-6">
          <h1 className="font-display text-[2.05rem] font-semibold leading-none tracking-tight text-foreground sm:text-[2.5rem] [transform:scaleY(1.06)] origin-left">
            Joseph Chun
          </h1>
          <p className="mt-1.5 text-sm text-muted sm:text-base">
            Head of Research · Creative Lab
          </p>
        </header>

        <p className="mb-8 max-w-3xl text-[15px] leading-relaxed text-muted">
          Joseph leads research at Student B’s Creative Lab. With a background in
          applying game theory to wireless communication networks, he is now
          exploring how network science and multi-agent systems can be used to
          model interactions in simulated worlds.
        </p>

        <div className="mb-7 grid gap-8 sm:grid-cols-2">
          <section>
            <SectionTitle>Education</SectionTitle>
            <ul className="space-y-3">
              {education.map((item) => (
                <li key={item.school}>
                  <p className="text-[15px] font-medium text-foreground">
                    {item.school}
                  </p>
                  <p className="mt-0.5 text-sm leading-snug text-muted">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionTitle>Experience</SectionTitle>
            <ul className="space-y-2.5">
              {experience.map((item) => (
                <li
                  key={item}
                  className="text-[15px] leading-snug text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section>
          <SectionTitle>Research Interests</SectionTitle>
          <ul className="space-y-2">
            {research.map((item) => (
              <li
                key={item}
                className="flex gap-2 text-sm leading-snug text-foreground"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

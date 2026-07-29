const education = [
  {
    school: "University of Pennsylvania",
    detail: "M.S.E. in Computer and Information Science (Artificial Intelligence)",
  },
  {
    school: "Harvard University",
    detail: "M.P.A. in International Development",
  },
  {
    school: "Northwestern University",
    detail: "MBA (dual degree with Harvard M.P.A.)",
  },
];

const experience = [
  "Central Bank Economist / Market Economist",
  "IT company Principal Economist & Digital Currency Project Manager",
  "Co-founder, Student B",
];

const books = [
  {
    title: "Animal Intelligence Series",
    description:
      "A modern fable for the 21st century, following animal agents that learn about the human world.",
  },
  {
    title: "Economics as Code",
    description:
      "A vision of economics in the age of artificial intelligence, where algorithms, AI agents, and digital institutions reshape how economies function.",
  },
];

const research = [
  "Character Robotics and Score-Based AI Dialogue Systems",
];

const notes = [
  "Applied Mathematics for Artificial Intelligence",
  "Game Engine Architecture",
  "Mechanism Design in Games and Economics",
  "Blockchain and Digital Currency",
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 border-b border-line pb-1.5 text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <div className="cv-page min-h-full">
      <main className="animate-rise mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        {/* Header */}
        <header className="mb-8 flex flex-col gap-4 border-b border-foreground/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-[2.05rem] font-semibold leading-none tracking-tight text-foreground sm:text-[2.5rem] [transform:scaleY(1.06)] origin-left">
              Will Shin
            </h1>
            <p className="mt-1.5 text-sm text-muted sm:text-base">
              Author · Computer Science Researcher · Economist
            </p>
          </div>
          <a
            href="mailto:wishin@seas.upenn.edu"
            className="text-sm text-accent transition-opacity hover:opacity-70"
          >
            wishin@seas.upenn.edu
          </a>
        </header>

        {/* About */}
        <p className="mb-8 max-w-3xl text-[15px] leading-relaxed text-muted">
          Will Shin is an author, computer science researcher, and economist.
          His work explores the intersection of artificial intelligence,
          economics, philosophy, and storytelling through books, research, and
          creative projects.
        </p>

        {/* Two-column: Education + Experience */}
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

        {/* Books */}
        <section className="mb-7">
          <SectionTitle>Books</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            {books.map((book) => (
              <article key={book.title}>
                <h3 className="font-display text-xl tracking-tight text-foreground">
                  {book.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {book.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Two-column: Research + Notes */}
        <div className="mb-7 grid gap-8 sm:grid-cols-2">
          <section>
            <SectionTitle>Current Research</SectionTitle>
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
            <p className="mt-3 text-xs text-muted">
              Publications — coming soon
            </p>
          </section>

          <section>
            <SectionTitle>Notes</SectionTitle>
            <ul className="space-y-2">
              {notes.map((item) => (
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
        </div>

        {/* Contact */}
        <section className="border-t border-line pt-5">
          <SectionTitle>Contact</SectionTitle>
          <p className="text-sm text-muted">
            For research collaborations, speaking engagements, or general
            inquiries:{" "}
            <a
              href="mailto:wishin@seas.upenn.edu"
              className="font-medium text-accent transition-opacity hover:opacity-70"
            >
              wishin@seas.upenn.edu
            </a>
          </p>
        </section>
      </main>
    </div>
  );
}

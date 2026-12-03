const education = [
  {
    school: "University of Pennsylvania",
    detail: "M.S.E. in Computer and Information Science (Artificial Intelligence)",
  },
  {
    school: "Harvard University",
    detail:
      "M.P.A. in International Development (dual degree with Northwestern MBA)",
  },
];

const experience = [
  "Economist",
  "IT company Digital Currency Project Principal Manager",
  "Author, Student B",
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
  "Score-Based AI Dialogue Systems",
  "Applied Mathematics for Artificial Intelligence",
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
        <header className="mb-8 border-b border-foreground/15 pb-6">
          <h1 className="font-display text-[2.05rem] font-semibold leading-none tracking-tight text-foreground sm:text-[2.5rem] [transform:scaleY(1.06)] origin-left">
            Will Shin
          </h1>
          <p className="mt-1.5 text-sm text-muted sm:text-base">
            Author · Independent Researcher
          </p>
        </header>

        <p className="mb-8 max-w-3xl text-[15px] leading-relaxed text-muted">
          Will Shin is an author, computer science researcher, and economist.
          His work explores the intersection of artificial intelligence,
          economics, and storytelling through books, research, and creative
          projects.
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
          <p className="mt-3 text-xs text-muted">Publications — coming soon</p>
        </section>
      </main>
    </div>
  );
}

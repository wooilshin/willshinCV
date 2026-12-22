import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alice Shin",
  description:
    "Alice Shin is a designer, illustrator, and entrepreneur behind the Animal Intelligence series.",
};

const education = [
  {
    school: "Georgetown University",
    detail: "M.A. in Applied Linguistics",
  },
  {
    school: "Ewha Womans University",
    detail: "B.A. in Fashion Design",
  },
];

const experience = [
  "Former CEO of Blue Cheese, a character design startup",
  "Designer and Merchandiser (MD)",
  "Educational Materials Developer and Instructor",
];

const books = [
  {
    title: "Animal Intelligence Series",
    description:
      "A modern fable for the 21st century, following generations of animal agents who secretly learn what humans know and build a civilization of their own.",
  },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 border-b border-line pb-1.5 text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
      {children}
    </h2>
  );
}

export default function AlicePage() {
  return (
    <div className="cv-page min-h-full">
      <main className="animate-rise mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <header className="mb-8 border-b border-foreground/15 pb-6">
          <h1 className="font-display text-[2.05rem] font-semibold leading-none tracking-tight text-foreground sm:text-[2.5rem] [transform:scaleY(1.06)] origin-left">
            Alice Shin
          </h1>
          <p className="mt-1.5 text-sm text-muted sm:text-base">
            CEO · Designer · Illustrator
          </p>
        </header>

        <p className="mb-8 max-w-3xl text-[15px] leading-relaxed text-muted">
          Alice Shin is a designer, illustrator, and entrepreneur. She
          illustrates comics and designs characters for the Animal Intelligence
          series, bringing the world of Animal Agents to life through her
          artwork.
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
      </main>
    </div>
  );
}

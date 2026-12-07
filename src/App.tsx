import { useEffect, useState } from "react";
import { ArrowUpRight, FileText, Mail, Phone } from "lucide-react";
import { VoiceStage } from "./components/VoiceStage";
import {
  ADRIEN_CONTACT,
  CV_PDF_PATH,
  LOCALIZED_CONTENT,
  type SupportedLang,
} from "./data/adrienProfile";

const LANGUAGE_OPTIONS: { code: SupportedLang; label: string }[] = [
  { code: "fr", label: "Français" },
  { code: "en", label: "English" },
  { code: "de", label: "Deutsch" },
];

export default function App() {
  const [lang, setLang] = useState<SupportedLang>("fr");
  const content = LOCALIZED_CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A1917]">
      {/* Top Bar Contract: 3 zones — Wordmark | 4 single-line links | 1 primary action */}
      <header className="border-b border-[#E6DFD3]">
        <div className="max-w-[1120px] mx-auto px-6 md:px-10 py-5 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-serif-display text-xl sm:text-2xl font-medium tracking-tight text-[#1A1917] whitespace-nowrap shrink-0"
          >
            Adrien Defontaine
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm text-[#5C574F]"
          >
            <a
              href="#profil"
              className="hover:text-[#1A1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {content.nav.profile}
            </a>
            <a
              href="#experiences"
              className="hover:text-[#1A1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {content.nav.experience}
            </a>
            <a
              href="#formation"
              className="hover:text-[#1A1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {content.nav.education}
            </a>
            <a
              href="#contact"
              className="hover:text-[#1A1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {content.nav.contact}
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href={CV_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg border border-[#D4CCC0] bg-[#FAF7F2] text-[#1A1917] hover:bg-[#F3EEE5] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A2F]"
            >
              <FileText className="w-3.5 h-3.5 text-[#1E3A2F]" />
              <span>{content.nav.downloadCv}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-[1120px] mx-auto px-6 md:px-10">
        {/* Hero & Dominant Voice Focal Anchor */}
        <section className="pt-14 pb-16 md:pt-20 md:pb-24 border-b border-[#E6DFD3]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-medium tracking-wide text-[#5C574F]">
                {content.hero.kicker}
              </p>
              <h1 className="mt-4 font-serif-display text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.08] tracking-tight text-[#1A1917] text-balance">
                {content.hero.headline}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#5C574F] max-w-[65ch]">
                {content.hero.subtitle}
              </p>
            </div>

            {/* Interactive Language Selector */}
            <div
              role="group"
              aria-label="Language selection"
              className="inline-flex items-center gap-1 p-1 bg-[#F3EEE5] border border-[#E6DFD3] rounded-lg self-start lg:self-end shrink-0"
            >
              {LANGUAGE_OPTIONS.map((option) => {
                const active = lang === option.code;
                return (
                  <button
                    key={option.code}
                    type="button"
                    onClick={() => setLang(option.code)}
                    aria-pressed={active}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A2F] ${
                      active
                        ? "bg-white text-[#1A1917] shadow-xs"
                        : "text-[#5C574F] hover:text-[#1A1917]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <VoiceStage lang={lang} content={content.hero} />
        </section>

        {/* 01. Profile Summary & Core Competencies */}
        <section id="profil" className="py-14 md:py-20 border-b border-[#E6DFD3]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-normal text-[#1A1917]">
                01. {content.sections.profileTitle}
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <p className="text-[15px] sm:text-base leading-[1.7] text-[#1A1917] max-w-[68ch]">
                {content.profile.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 pt-6 border-t border-[#E6DFD3]">
                <div>
                  <h3 className="text-xs font-medium text-[#8A8377]">
                    {content.sections.skillsLabel}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1A1917]">
                    {content.profile.skills.join(" · ")}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xs font-medium text-[#8A8377]">
                      {content.sections.languagesLabel}
                    </h3>
                    <p className="mt-1 text-sm text-[#1A1917]">
                      {content.profile.languages}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-medium text-[#8A8377]">
                      {content.sections.toolsLabel}
                    </h3>
                    <p className="mt-1 text-sm text-[#1A1917]">
                      {content.profile.tools}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-medium text-[#8A8377]">
                      {content.sections.interestsLabel}
                    </h3>
                    <p className="mt-1 text-sm text-[#1A1917]">
                      {content.profile.interests}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02. Professional Experience */}
        <section id="experiences" className="py-14 md:py-20 border-b border-[#E6DFD3]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-normal text-[#1A1917]">
                02. {content.sections.experienceTitle}
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E6DFD3]">
              {content.experiences.map((exp, index) => (
                <article
                  key={exp.company}
                  className={index === 0 ? "pb-10" : "pt-10"}
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <h3 className="font-serif-display text-2xl font-medium text-[#1A1917]">
                      {exp.role}
                    </h3>
                    <span className="text-sm font-medium text-[#5C574F] tabular-nums shrink-0">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-[#5C574F]">
                    <span>{exp.company}</span>
                    <span aria-hidden="true" className="mx-2 text-[#C7BEB0]">
                      ·
                    </span>
                    <span>{exp.context}</span>
                  </p>

                  <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-[#1A1917]">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-baseline gap-3">
                        <span
                          aria-hidden="true"
                          className="text-xs text-[#8A8377] select-none"
                        >
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03. Education */}
        <section id="formation" className="py-14 md:py-20 border-b border-[#E6DFD3]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-normal text-[#1A1917]">
                03. {content.sections.educationTitle}
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E6DFD3]">
              {content.education.map((edu, index) => (
                <article
                  key={edu.degree}
                  className={
                    index === 0
                      ? "pb-8"
                      : index === content.education.length - 1
                        ? "pt-8"
                        : "py-8"
                  }
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <h3 className="font-serif-display text-xl sm:text-2xl font-medium text-[#1A1917]">
                      {edu.degree}
                    </h3>
                    <span className="text-sm font-medium text-[#5C574F] tabular-nums shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#5C574F]">{edu.institution}</p>
                  <p className="mt-2 text-sm text-[#1A1917] leading-relaxed">
                    {edu.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 04. Civic & Complementary Experience */}
        <section className="py-14 md:py-20 border-b border-[#E6DFD3]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-normal text-[#1A1917]">
                04. {content.sections.civicTitle}
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <h3 className="font-serif-display text-xl sm:text-2xl font-medium text-[#1A1917]">
                    {content.civic.title}
                  </h3>
                  <span className="text-sm font-medium text-[#5C574F] tabular-nums shrink-0">
                    {content.civic.period}
                  </span>
                </div>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#1A1917] max-w-[68ch]">
                  {content.civic.description}
                </p>
              </div>

              <div className="pt-5 border-t border-[#E6DFD3]">
                <h4 className="text-xs font-medium text-[#8A8377]">
                  {content.civic.otherLabel}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#1A1917]">
                  {content.civic.otherItems}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimalist Contact Footer */}
      <footer id="contact" className="max-w-[1120px] mx-auto px-6 md:px-10 py-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-serif-display text-2xl text-[#1A1917]">
              {ADRIEN_CONTACT.name}
            </p>
            <p className="mt-1 text-sm text-[#5C574F]">{content.footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#1A1917]">
            <a
              href={ADRIEN_CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#1E3A2F] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#5C574F]" />
              <span>{ADRIEN_CONTACT.phone}</span>
            </a>

            <a
              href={`mailto:${ADRIEN_CONTACT.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#1E3A2F] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#5C574F]" />
              <span>{ADRIEN_CONTACT.email}</span>
            </a>

            <a
              href={ADRIEN_CONTACT.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#1E3A2F] underline decoration-[#D4CCC0] underline-offset-4 transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={CV_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#1E3A2F] font-medium hover:underline underline-offset-4 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{content.footer.viewCv}</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

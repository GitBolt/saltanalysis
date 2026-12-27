import { GetStaticProps } from "next";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Layout, { AUTHOR_ID, ORG_ID } from "@/components/Layout";
import styles from "@/styles/Exam.module.css";
import { getFeaturedSaltPages } from "@/data/salts";
import { getSaltColour, getSaltOdour, getSaltSolubility } from "@/utils/prelims";
import { EXAM_STEPS, ExamSalt, idealSteps } from "@/utils/exam";
import { trackEvent } from "@/utils/mixpanel";
import { whatsappHref } from "@/components/ShareBar";
import { breadcrumbJsonLd } from "@/components/ContentBlocks";
import { contentDate } from "@/utils/listing";

const crumbs = [
  { href: "/", label: "Salt Analysis" },
  { href: "/exam", label: "Exam Mode" },
];

interface ExamProps {
  salts: ExamSalt[];
  cations: string[];
  anions: string[];
}

type Phase = "intro" | "testing" | "result";

const STAGES = ["Preliminary", "Anion", "Cation"] as const;

interface GlassSelectProps {
  label: string;
  value: string;
  options: string[];
  placeholder?: string;
  onChange: (value: string) => void;
}

function GlassSelect({
  label,
  value,
  options,
  placeholder = "Choose…",
  onChange,
}: GlassSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={styles.selectField} ref={rootRef}>
      <span className={styles.selectLabel}>{label}</span>
      <button
        type="button"
        className={`${styles.selectTrigger} ${open ? styles.selectTriggerOpen : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={value ? styles.selectValue : styles.selectPlaceholder}>
          {value || placeholder}
        </span>
        <svg
          className={`${styles.selectChevron} ${open ? styles.selectChevronOpen : ""}`}
          viewBox="0 0 16 16"
          width="15"
          height="15"
          aria-hidden="true"
          fill="none"
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && (
        <ul className={styles.selectMenu} role="listbox" aria-label={label}>
          {options.map((opt) => {
            const active = opt === value;
            return (
              <li key={opt} role="option" aria-selected={active}>
                <button
                  type="button"
                  className={`${styles.selectOption} ${active ? styles.selectOptionActive : ""}`}
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                >
                  <span>{opt}</span>
                  {active && (
                    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none">
                      <path
                        d="M3.5 8.5l3 3 6-6.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

const bumpSolved = (): number => {
  try {
    const n = Number(window.localStorage.getItem("sa:exam:solved") || "0") + 1;
    window.localStorage.setItem("sa:exam:solved", String(n));
    return n;
  } catch {
    return 0;
  }
};

export default function ExamMode({ salts, cations, anions }: ExamProps) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [salt, setSalt] = useState<ExamSalt | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [guessCation, setGuessCation] = useState("");
  const [guessAnion, setGuessAnion] = useState("");
  const [solved, setSolved] = useState(0);
  const [round, setRound] = useState(0);

  const start = () => {
    const pool = salts.filter((s) => s.id !== salt?.id);
    const next = pool[Math.floor(Math.random() * pool.length)];
    setSalt(next);
    setDone([]);
    setGuessCation("");
    setGuessAnion("");
    setPhase("testing");
    setRound((r) => r + 1);
    trackEvent("Exam Mode Started", { round: round + 1 });
  };

  const runStep = (id: string) => {
    if (done.includes(id)) return;
    setDone([...done, id]);
    trackEvent("Exam Mode Step", { step: id, step_number: done.length + 1 });
  };

  const submit = () => {
    if (!salt) return;
    const cationRight = guessCation === salt.cation;
    const anionRight = guessAnion === salt.anion;
    if (cationRight && anionRight) setSolved(bumpSolved());
    setPhase("result");
    trackEvent("Exam Mode Finished", {
      salt_name: salt.name,
      cation_correct: cationRight,
      anion_correct: anionRight,
      steps_used: done.length,
      ideal_steps: idealSteps(salt),
    });
  };

  const cationRight = salt && guessCation === salt.cation;
  const anionRight = salt && guessAnion === salt.anion;

  return (
    <Layout
      title="Exam Mode: Unknown Salt Practical Simulator | Salt Analysis"
      description="Practise the Class 12 salt analysis practical on a random unknown salt. Choose tests in order, read the observations, then name the cation and anion."
      canonicalUrl="https://saltanalysis.com/exam"
      keywords="salt analysis simulator, salt analysis practice, unknown salt practical, virtual lab salt analysis, class 12 chemistry practical practice"
      markdownUrl="https://saltanalysis.com/exam.md"
      extraJsonLd={[
        breadcrumbJsonLd(crumbs),
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Salt Analysis Exam Mode",
          applicationCategory: "EducationalApplication",
          operatingSystem: "Web",
          url: "https://saltanalysis.com/exam",
          inLanguage: "en-IN",
          isAccessibleForFree: true,
          dateModified: contentDate("exam"),
          author: { "@id": AUTHOR_ID },
          publisher: { "@id": ORG_ID },
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
          description:
            "Unknown-salt practical simulator for CBSE and ISC Class 12 salt analysis.",
        },
      ]}
    >
      <main className={styles.page}>
        <h1>Exam Mode: find the unknown salt</h1>

        {phase === "intro" && (
          <>
            <p className={styles.lead}>
              You get one of the {salts.length} salts that examiners hand out. Run the tests the way you
              would in the lab: preliminary tests, then the anion, then the cation groups in order. Each
              test shows what you would see. When you are sure, name the cation and anion.
            </p>
            <ul className={styles.rules}>
              <li>Fewer tests is better, but skipping a group gives you a wrong answer in the exam.</li>
              <li>Stop the cation groups as soon as one is positive.</li>
              <li>Nothing is saved to an account. It works offline once loaded.</li>
            </ul>
            <button type="button" className={styles.primary} onClick={start}>
              Get an unknown salt
            </button>
          </>
        )}

        {phase !== "intro" && salt && (
          <>
            <p className={styles.lead}>
              Salt #{round}. Tests run: {done.length}.
            </p>
            <div className={styles.grid}>
              <div>
                {STAGES.map((stage) => (
                  <section key={stage} className={styles.stage}>
                    <h2>{stage === "Preliminary" ? "Preliminary tests" : `${stage} tests`}</h2>
                    <ul className={styles.steps}>
                      {EXAM_STEPS.filter((s) => s.stage === stage).map((step) => {
                        const ran = done.includes(step.id);
                        return (
                          <li key={step.id}>
                            <button
                              type="button"
                              className={`${styles.step} ${ran ? styles.stepRan : ""}`}
                              onClick={() => runStep(step.id)}
                              disabled={phase === "result"}
                            >
                              {step.label}
                            </button>
                            {ran && <p className={styles.observation}>{step.observe(salt)}</p>}
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}
              </div>

              <aside className={styles.answer}>
                {phase === "testing" && (
                  <>
                    <h2>Your result</h2>
                    <GlassSelect
                      label="Cation (basic radical)"
                      value={guessCation}
                      options={cations}
                      placeholder="Select cation"
                      onChange={setGuessCation}
                    />
                    <GlassSelect
                      label="Anion (acidic radical)"
                      value={guessAnion}
                      options={anions}
                      placeholder="Select anion"
                      onChange={setGuessAnion}
                    />
                    <button
                      type="button"
                      className={styles.primary}
                      disabled={!guessCation || !guessAnion}
                      onClick={submit}
                    >
                      Submit answer
                    </button>
                  </>
                )}

                {phase === "result" && (
                  <>
                    <h2>{cationRight && anionRight ? "Correct!" : "Not quite"}</h2>
                    <p>
                      The salt was <strong>{salt.name} ({salt.formula})</strong>.
                    </p>
                    <ul className={styles.verdict}>
                      <li>
                        Cation: you said {guessCation}, {cationRight ? "right" : `it was ${salt.cation}`}.
                      </li>
                      <li>
                        Anion: you said {guessAnion}, {anionRight ? "right" : `it was ${salt.anion}`}.
                      </li>
                      <li>
                        You ran {done.length} tests. A clean run takes about {idealSteps(salt)}, plus the
                        confirmatory tests.
                      </li>
                      {solved > 0 && <li>Salts solved on this phone: {solved}.</li>}
                    </ul>
                    <p>
                      <Link href={`/salt/${salt.id}/analysis`}>
                        Read the full {salt.formula} writeup with confirmatory tests
                      </Link>
                    </p>
                    <button type="button" className={styles.primary} onClick={start}>
                      Next unknown salt
                    </button>
                    <a
                      className={styles.share}
                      href={whatsappHref(
                        cationRight && anionRight
                          ? `I found the unknown salt (${salt.formula}) in ${done.length} tests on Salt Analysis Exam Mode. Try yours:`
                          : "Try the unknown salt practical simulator before the exam:",
                        "/exam",
                        "exam_result"
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("Share Clicked", {
                          channel: "whatsapp",
                          placement: "exam_result",
                          page_path: "/exam",
                        })
                      }
                    >
                      Challenge your lab group
                    </a>
                  </>
                )}
              </aside>
            </div>
          </>
        )}

        <section className={styles.about}>
          <h2>How this simulator follows the real practical</h2>
          <p>
            The steps match the CBSE and ISC scheme taught in the{" "}
            <Link href="/how-to-do-salt-analysis">salt analysis guide</Link>. Anions come first: dilute
            H₂SO₄ reveals carbonate, sulphide, sulphite, nitrite and acetate; conc. H₂SO₄ reveals chloride,
            bromide, iodide, nitrate and oxalate; sulphate and phosphate need their own tests. Cations go
            group by group from <Link href="/group/zero">Group 0</Link> (ammonium) to{" "}
            <Link href="/group/6">Group VI</Link> (magnesium), and you stop at the first group that gives a
            precipitate. Revise the reagent of each group on the <Link href="/group">group pages</Link> and
            the confirmatory tests on the <Link href="/test">named test pages</Link>.
          </p>
        </section>
      </main>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps<ExamProps> = async () => {
  const salts: ExamSalt[] = getFeaturedSaltPages().map((s) => ({
    id: s.id,
    name: s.name,
    formula: s.formula,
    cation: s.cation.formula,
    anion: s.anion.formula,
    colour: getSaltColour(s.cation, s.anion),
    odour: getSaltOdour(s.cation, s.anion),
    solubility: getSaltSolubility(s.cation, s.anion),
  }));
  return {
    props: {
      salts,
      cations: Array.from(new Set(salts.map((s) => s.cation))).sort(),
      anions: Array.from(new Set(salts.map((s) => s.anion))).sort(),
    },
  };
};

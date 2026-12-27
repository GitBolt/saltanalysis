import { useState } from "react";
import Layout, { AUTHOR_ID, ORG_ID } from "@/components/Layout";
import styles from "@/styles/Guide.module.css";
import Link from "next/link";
import { trackEvent } from "@/utils/mixpanel";
import { QUIZ_QUESTIONS } from "@/data/quiz";
import { breadcrumbJsonLd } from "@/components/ContentBlocks";
import { contentDate } from "@/utils/listing";

const crumbs = [
  { href: "/", label: "Salt Analysis" },
  { href: "/quiz", label: "Unknown salt quiz" },
];

export default function QuizPage() {
  const [picked, setPicked] = useState<Array<number | null>>(
    QUIZ_QUESTIONS.map(() => null)
  );
  const [submitted, setSubmitted] = useState(false);

  const score = picked.reduce<number>((total, choice, index) => {
    if (choice === QUIZ_QUESTIONS[index].answer) return total + 1;
    return total;
  }, 0);

  return (
    <Layout
      title="Unknown Salt Quiz | Class 12 Salt Analysis"
      description="Class 12 salt analysis quiz: colour, groups, confirmatory tests. 15 questions for the practical."
      canonicalUrl="https://saltanalysis.com/quiz"
      keywords="salt analysis quiz, class 12 chemistry practical quiz, unknown salt"
      markdownUrl="https://saltanalysis.com/quiz.md"
      extraJsonLd={[
        breadcrumbJsonLd(crumbs),
        {
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: "Unknown salt quiz",
          educationalLevel: "CBSE Class 12",
          educationalUse: "practice",
          learningResourceType: "Quiz",
          isAccessibleForFree: true,
          inLanguage: "en-IN",
          url: "https://saltanalysis.com/quiz",
          dateModified: contentDate("quiz"),
          author: { "@id": AUTHOR_ID },
          publisher: { "@id": ORG_ID },
        },
      ]}
    >
      <div className={styles.page}>
        <h1>Unknown salt quiz</h1>
        <p className={styles.lead}>
          15 questions on colour, groups, and confirmatory tests. Then open a{" "}
          <Link href="/how-to-do-salt-analysis">salt writeup</Link>.
        </p>
        <ol className={styles.quiz}>
          {QUIZ_QUESTIONS.map((item, index) => (
            <li key={item.q}>
              <p>
                <strong>{item.q}</strong>
              </p>
              <div className={styles.options}>
                {item.options.map((option, optionIndex) => {
                  const selected = picked[index] === optionIndex;
                  const correct = submitted && optionIndex === item.answer;
                  const wrong = submitted && selected && optionIndex !== item.answer;
                  return (
                    <label
                      key={option}
                      className={`${styles.option} ${correct ? styles.correct : ""} ${wrong ? styles.wrong : ""}`}
                    >
                      <input
                        type="radio"
                        name={`q-${index}`}
                        checked={selected}
                        onChange={() => {
                          const next = [...picked];
                          next[index] = optionIndex;
                          setPicked(next);
                          setSubmitted(false);
                        }}
                      />
                      {option}
                    </label>
                  );
                })}
              </div>
            </li>
          ))}
        </ol>
        <button
          type="button"
          className={styles.submit}
          onClick={() => {
            setSubmitted(true);
            trackEvent("Quiz Submitted", { score, total: QUIZ_QUESTIONS.length });
          }}
        >
          Check answers
        </button>
        {submitted && (
          <p className={styles.score}>
            Score: {score} / {QUIZ_QUESTIONS.length}
          </p>
        )}
      </div>
    </Layout>
  );
}

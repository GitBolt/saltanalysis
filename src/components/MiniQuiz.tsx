import { useMemo, useState } from "react";
import styles from "@/styles/Practice.module.css";
import { trackEvent } from "@/utils/mixpanel";
import { whatsappHref } from "@/components/ShareBar";

export interface MiniQuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

interface MiniQuizProps {
  saltName: string;
  saltFormula: string;
  path: string;
  questions: MiniQuizQuestion[];
}

const MiniQuiz: React.FC<MiniQuizProps> = ({ saltName, saltFormula, path, questions }) => {
  const [picked, setPicked] = useState<Array<number | null>>(() => questions.map(() => null));
  const answered = picked.filter((p) => p !== null).length;
  const score = useMemo(
    () => picked.reduce<number>((t, p, i) => (p === questions[i].answer ? t + 1 : t), 0),
    [picked, questions]
  );
  const finished = answered === questions.length;

  if (!questions.length) return null;

  return (
    <section className={styles.quiz} aria-labelledby="viva-check">
      <h2 id="viva-check" className={styles.quizTitle}>
        Quick viva check: {saltFormula}
      </h2>
      <p className={styles.quizLead}>
        {questions.length} questions an examiner asks about this salt. Tap an answer.
      </p>
      <ol className={styles.quizList}>
        {questions.map((item, index) => {
          const choice = picked[index];
          return (
            <li key={item.q}>
              <p className={styles.quizQ}>{item.q}</p>
              <div className={styles.quizOptions}>
                {item.options.map((option, optionIndex) => {
                  const show = choice !== null;
                  const isAnswer = optionIndex === item.answer;
                  const isPicked = optionIndex === choice;
                  return (
                    <button
                      type="button"
                      key={option}
                      disabled={show}
                      className={`${styles.quizOption} ${show && isAnswer ? styles.right : ""} ${
                        show && isPicked && !isAnswer ? styles.wrongPick : ""
                      }`}
                      onClick={() => {
                        const next = [...picked];
                        next[index] = optionIndex;
                        setPicked(next);
                        const nextScore = next.reduce<number>(
                          (t, p, i) => (p === questions[i].answer ? t + 1 : t),
                          0
                        );
                        const done = next.every((p) => p !== null);
                        trackEvent("Mini Quiz Answered", {
                          salt_name: saltName,
                          question_index: index,
                          correct: isAnswer,
                        });
                        if (done) {
                          trackEvent("Mini Quiz Finished", {
                            salt_name: saltName,
                            score: nextScore,
                            total: questions.length,
                          });
                        }
                      }}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {choice !== null && <p className={styles.quizExplain}>{item.explain}</p>}
            </li>
          );
        })}
      </ol>
      {finished && (
        <div className={styles.scoreCard}>
          <p className={styles.scoreBig}>
            {score} / {questions.length}
          </p>
          <p>
            {score === questions.length
              ? "Viva-ready on this salt."
              : "Read the tables above once more, then try the full quiz."}
          </p>
          <a
            className={styles.scoreShare}
            href={whatsappHref(
              `I got ${score}/${questions.length} on the ${saltName} (${saltFormula}) viva check. Can you beat it?`,
              path,
              "mini_quiz_score"
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("Share Clicked", {
                channel: "whatsapp",
                placement: "mini_quiz_score",
                page_path: path,
                score,
              })
            }
          >
            Challenge your lab group on WhatsApp
          </a>
        </div>
      )}
    </section>
  );
};

export default MiniQuiz;

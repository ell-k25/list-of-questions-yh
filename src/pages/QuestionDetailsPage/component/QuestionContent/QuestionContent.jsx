import { useState } from "react";
import styles from "./styles.module.css";
import RichAnswer from "../../../../components/RichAnswer/RichAnswer";

const QuestionContent = ({ question }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <section className={styles.section}>
        <h2>Краткий ответ</h2>

        <div className={styles.answer}><RichAnswer content={question.shortAnswer} /></div>
      </section>
      <section className={styles.section}>
        <h2>Развёрнутый ответ</h2>

        <div
          className={`${styles.detailedAnswer} ${!isExpanded ? styles.collapsed : ""}`}
        >
          <RichAnswer content={question.longAnswer} />
        </div>

        <button
          className={styles.expandButton}
          onClick={() => setIsExpanded((prev) => !prev)}
        >
          {isExpanded ? "Свернуть" : "Развернуть"}{" "}
          <span>{isExpanded ? "⌃" : "⌄"}</span>
        </button>
      </section>
    </>
  );
};

export default QuestionContent;

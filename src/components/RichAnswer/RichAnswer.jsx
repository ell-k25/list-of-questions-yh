import DOMPurify from "dompurify";
import styles from "./styles.module.css";

const RichAnswer = ({ content }) => {
  if (!content) return null;

  const cleanHTML = DOMPurify.sanitize(content, {
    USE_PROFILES: { html: true },
  });

  return (
    <div
      className={styles.richAnswer}
      dangerouslySetInnerHTML={{ __html: cleanHTML }}
    />
  );
};

export default RichAnswer;
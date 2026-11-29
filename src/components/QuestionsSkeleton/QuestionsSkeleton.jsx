import styles from "./styles.module.css";

const QuestionsSkeleton = () => {
  return (
    <div className={styles.list}>
      <div className={styles.pageTitle} />
      <div className={styles.cards}>
        {Array.from({ length: 8 }).map((_, index) => (
          <div className={styles.card} key={index}>
            <div className={styles.title} />
            <div className={styles.arrow} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestionsSkeleton;

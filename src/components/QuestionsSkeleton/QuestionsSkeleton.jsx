import styles from "./styles.module.css";

const QuestionsSkeleton = () => {
  return (
    <div className={styles.list}>
      <div className={`${styles.pageTitle} skeleton`} />

      <div className={styles.cards}>
        {Array.from({ length: 8 }).map((_, index) => (
          <div className={styles.card} key={index}>
            <div className={`${styles.dot} skeleton`} />
            <div className={`${styles.title} skeleton`} />
            <div className={`${styles.arrow} skeleton`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuestionsSkeleton;

import styles from "./styles.module.css";

const QuestionNavigation = ({
  previousQuestion,
  nextQuestion,
  onPrevious,
  onNext,
  loading,
}) => {
  return (
    <nav className={styles.navigation}>
      <button
        type="button"
        className={styles.previousButton}
        disabled={!previousQuestion || loading}
        onClick={onPrevious}
      >
        ‹ Предыдущий
      </button>
      <button
        type="button"
        className={styles.nextButton}
        disabled={!nextQuestion || loading}
        onClick={onNext}
      >
        Следующий ›
      </button>
    </nav>
  );
};

export default QuestionNavigation;

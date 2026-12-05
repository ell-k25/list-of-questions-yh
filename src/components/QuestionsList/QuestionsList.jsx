import styles from "./styles.module.css";

import QuestionCard from "../QuestionCard/QuestionCard";

const QuestionsList = ({ questions = [], navigationState }) => {
  if (!questions.length) {
    return <p>Вопросы не найдены</p>;
  }

  return (
    <div className={styles.list}>
      {questions.map((question) => (
        <QuestionCard
          key={question.id}
          question={question}
          navigationState={navigationState}
        />
      ))}
    </div>
  );
};

export default QuestionsList;

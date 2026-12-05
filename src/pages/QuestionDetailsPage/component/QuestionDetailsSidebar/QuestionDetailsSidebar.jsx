import { useNavigate } from "react-router-dom";
import styles from "./styles.module.css";

const DEFAULT_FILTERS = {
  titleOrDescription: "",
  specializationId: [],
  skills: [],
  complexity: [],
  rate: [],
};

const QuestionDetailsSidebar = ({ question }) => {
  const navigate = useNavigate();

  const skills = question.questionSkills || [];

  const handleSkillClick = (skillId) => {
    navigate("/questions", {
      state: {
        filters: {
          ...DEFAULT_FILTERS,
          skills: [skillId],
        },
        page: 1,
        limit: 10,
      },
    });
  };

  return (
    <section className={styles.sidebarCard}>
      <div className={styles.section}>
        <h3>Уровень:</h3>

        <div className={styles.badges}>
          <div className={styles.badge}>
            Рейтинг
            <span>{question.rate}</span>
          </div>

          <div className={styles.badge}>
            Сложность
            <span>{question.complexity}</span>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h3>Навыки:</h3>

        <div className={styles.tags}>
          {skills.length > 0 ? (
            skills.map((skill) => (
              <button
                key={skill.id}
                type="button"
                className={styles.tag}
                onClick={() => handleSkillClick(skill.id)}
                title={`Показать вопросы по навыку ${skill.title}`}
              >
                {skill.title}
              </button>
            ))
          ) : (
            <span className={styles.empty}>Навыки не указаны</span>
          )}
        </div>
      </div>

      <div className={styles.section}>
        <h3>Ключевые слова:</h3>

        <div className={styles.keywords}>
          {question.keywords?.map((keyword) => (
            <span key={keyword}>#{keyword}</span>
          ))}
        </div>
      </div>

      {question.author && (
        <div className={styles.authorName}>Автор: {question.author.name}</div>
      )}
    </section>
  );
};

export default QuestionDetailsSidebar;

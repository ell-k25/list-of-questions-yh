import { useNavigate, useParams, useLocation } from "react-router-dom";

import { useEffect, useState } from "react";

import styles from "./styles.module.css";
import QuestionPageSkeleton from "./component/Skeleton/QuestionDetailsPageSkeleton";

import QuestionHeader from "./component/QuestionHeader/QuestionHeader";
import QuestionNavigation from "./component/QuestionNavigation/QuestionNavigation";
import QuestionContent from "./component/QuestionContent/QuestionContent";
import QuestionDetailsSidebar from "./component/QuestionDetailsSidebar/QuestionDetailsSidebar";
import AuthorCard from "./component/AuthorCard/AuthorCard";

import { getQuestionById } from "../../api/questionService";
import { useQuestionNavigation } from "../../hooks/useQuestionNavigation";

const DEFAULT_FILTERS = {
  titleOrDescription: "",
  specializationId: [],
  skills: [],
  complexity: [],
  rate: [],
};

const QuestionDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const navigationState = location.state || {};

  const filters = navigationState.filters || DEFAULT_FILTERS;
  const page = navigationState.page || 1;
  const limit = navigationState.limit || 10;

  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const {
    previousQuestion,
    nextQuestion,
    previousPage,
    nextPage,
    loading: navigationLoading,
  } = useQuestionNavigation({
    currentQuestionId: id,
    filters,
    page,
    limit,
  });

  useEffect(() => {
    const controller = new AbortController();

    const fetchQuestion = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getQuestionById(id, {
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setQuestion(data);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Не удалось загрузить вопрос");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchQuestion();

    return () => controller.abort();
  }, [id]);

  const handleQuestionNavigate = (targetQuestion, targetPage) => {
    if (!targetQuestion || !targetPage) return;

    navigate(`/questions/${targetQuestion.id}`, {
      state: {
        filters,
        page: targetPage,
        limit,
      },
    });
  };

  const handleBack = () => {
    navigate("/questions", {
      state: navigationState,
    });
  };

  if (loading) {
    return <QuestionPageSkeleton />;
  }

  if (error || !question) {
    return (
      <main className={styles.page}>
        <div className={styles.content}>
          <p>{error || "Вопрос не найден"}</p>

          <button onClick={handleBack}>Вернуться к вопросам</button>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <button
          type="button"
          className={styles.backButton}
          onClick={handleBack}
        >
          ← Назад
        </button>

        <div className={styles.content}>
          <section className={styles.questionsColumn}>
            <QuestionHeader question={question} />

            <QuestionNavigation
              previousQuestion={previousQuestion}
              nextQuestion={nextQuestion}
              onPrevious={() =>
                handleQuestionNavigate(previousQuestion, previousPage)
              }
              onNext={() => handleQuestionNavigate(nextQuestion, nextPage)}
              loading={navigationLoading}
            />

            <QuestionContent question={question} />
          </section>

          <aside className={styles.sidebarColumn}>
            <QuestionDetailsSidebar question={question} />

            {question.author && <AuthorCard author={question.author} />}
          </aside>
        </div>
      </div>
    </main>
  );
};

export default QuestionDetailsPage;

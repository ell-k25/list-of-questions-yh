import { useEffect, useState } from "react";
import { getQuestions } from "../api/questionService";

export function useQuestionNavigation({
  currentQuestionId,
  filters,
  page,
  limit = 10,
}) {
  const [previous, setPrevious] = useState(null);
  const [next, setNext] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchNavigation = async () => {
      try {
        setLoading(true);
        setError(null);
        setPrevious(null);
        setNext(null);

        const currentData = await getQuestions({
          ...filters,
          page,
          limit,
          signal: controller.signal,
        });

        if (controller.signal.aborted) return;

        const questions = currentData.data || [];
        const currentIndex = questions.findIndex(
          (item) => String(item.id) === String(currentQuestionId),
        );

        if (currentIndex === -1) {
          setError("Текущий вопрос не найден в отфильтрованном списке");
          return;
        }

        const actualLimit = currentData.limit || limit;
        const totalPages = Math.ceil(currentData.total / currentData.limit);

        if (currentIndex > 0) {
          setPrevious({
            question: questions[currentIndex - 1],
            page,
          });
        } else if (page > 1) {
          const previousData = await getQuestions({
            ...filters,
            page: page - 1,
            limit: actualLimit,
            signal: controller.signal,
          });

          if (controller.signal.aborted) return;

          const list = previousData.data || [];

          if (list.length) {
            setPrevious({
              question: list[list.length - 1],
              page: page - 1,
            });
          }
        }

        if (currentIndex < questions.length - 1) {
          setNext({
            question: questions[currentIndex + 1],
            page,
          });
        } else if (page < totalPages) {
          const nextData = await getQuestions({
            ...filters,
            page: page + 1,
            limit: actualLimit,
            signal: controller.signal,
          });

          if (controller.signal.aborted) return;

          const list = nextData.data || [];

          if (list.length) {
            setNext({
              question: list[0],
              page: page + 1,
            });
          }
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Не удалось загрузить соседние вопросы");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchNavigation();

    return () => controller.abort();
  }, [currentQuestionId, filters, page, limit]);

  return {
    previousQuestion: previous?.question || null,
    nextQuestion: next?.question || null,
    previousPage: previous?.page || null,
    nextPage: next?.page || null,
    loading,
    error,
  };
}

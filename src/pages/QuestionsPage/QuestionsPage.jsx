import { useState, useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import QuestionsList from "../../components/QuestionsList/QuestionsList";
import { useQuestions } from "../../hooks/useQuestions";
import Pagination from "../../components/Pagination/Pagination";
import { useFiltersData } from "../../hooks/useFiltersData";
import Sidebar from "../../components/Sidebar/Sidebar";

import styles from "./styles.module.css";
import QuestionsSkeleton from "../../components/QuestionsSkeleton/QuestionsSkeleton";
import SidebarSkeleton from "../../components/SidebarSkeleton/SidebarSkeleton";

const initialFilters = {
  titleOrDescription: "",
  specializationId: [],
  skills: [],
  complexity: [],
  rate: [],
};

const QuestionsPage = () => {
  const location = useLocation();
  const [page, setPage] = useState(location.state?.page || 1);
  const [filters, setFilters] = useState(
    location.state?.filters || initialFilters,
  );

  const [debouncedSearch, setDebouncedSearch] = useState(
    filters.titleOrDescription,
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.titleOrDescription);
      setPage(1);
    }, 700);

    return () => clearTimeout(timer);
  }, [filters.titleOrDescription]);

  const filtersForRequest = useMemo(
    () => ({
      titleOrDescription: debouncedSearch,
      specializationId: filters.specializationId,
      skills: filters.skills,
      complexity: filters.complexity,
      rate: filters.rate,
    }),
    [
      debouncedSearch,
      filters.specializationId,
      filters.skills,
      filters.complexity,
      filters.rate,
    ],
  );

  const { questions, total, limit, loading, error } = useQuestions(
    filtersForRequest,
    page,
  );

  const {
    specializations,
    skills,
    loading: filtersLoading,
    error: filtersError,
  } = useFiltersData();

  const totalPages = Math.ceil(total / limit);

  const handleFiltersChange = (update) => {
    setFilters(update);
    setPage(1);
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
    setDebouncedSearch("");
    setPage(1);
  };

  return (
    <main>
      <div className={styles.page}>
        <div className={styles.content}>
          <div className={styles.questionsColumn}>
            {loading ? (
              <QuestionsSkeleton />
            ) : error ? (
              <>
                <h2 className={styles.pageTitle}>Вопросы</h2>
                <p>Ошибка: {error}</p>
              </>
            ) : (
              <>
                <h2 className={styles.pageTitle}>Вопросы</h2>
                {total === 0 ? (
                  <div className={styles.emptyState}>
                    <div className={styles.emptyStateContent}>
                      <h3>К сожалению, по запросу ничего не найдено.</h3>
                      <p>
                        Попробуйте изменить запрос или воспользуйтесь нашими
                        категориями.
                      </p>
                      <button
                        type="button"
                        className={styles.resetButton}
                        onClick={handleResetFilters}
                      >
                        Сбросить фильтр
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className={styles.questionsContainer}>
                      <QuestionsList
                        questions={questions}
                        navigationState={{
                          filters: filtersForRequest,
                          page,
                          limit,
                        }}
                      />
                    </div>

                    <div className={styles.paginationWrapper}>
                      <Pagination
                        currentPage={page}
                        total={totalPages}
                        onClickPage={setPage}
                      />
                    </div>
                  </>
                )}
              </>
            )}
          </div>

          {filtersLoading ? (
            <SidebarSkeleton />
          ) : filtersError ? (
            <aside>Не удалось загрузить фильтры</aside>
          ) : (
            <Sidebar
              specializations={specializations}
              skills={skills}
              filters={filters}
              onChange={handleFiltersChange}
            />
          )}
        </div>
      </div>
    </main>
  );
};

export default QuestionsPage;

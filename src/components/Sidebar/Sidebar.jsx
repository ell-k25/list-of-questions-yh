
import { useState } from "react";
import styles from "./styles.module.css";

const complexityOptions = [
  { label: "1–3", value: [1, 2, 3] },
  { label: "4–6", value: [4, 5, 6] },
  { label: "7–8", value: [7, 8] },
  { label: "9–10", value: [9, 10] },
];

const ratingOptions = [1, 2, 3, 4, 5];
const statusOptions = ["Изученные", "Не изученные", "Все"];

const Sidebar = ({
  specializations = [],
  skills = [],
  filters,
  onChange,
}) => {
  const [selectedStatus, setSelectedStatus] = useState("Все");
  const [showAllSpecializations, setShowAllSpecializations] =
    useState(false);
  const [showAllSkills, setShowAllSkills] = useState(false);

  const updateFilter = (name, value) => {
    onChange((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const toggleOption = (name, id) => {
    const currentValues = filters[name] || [];

    const newValues = currentValues.includes(id)
      ? currentValues.filter((item) => item !== id)
      : [...currentValues, id];

    updateFilter(name, newValues);
  };

  const visibleSpecializations = showAllSpecializations
    ? specializations
    : specializations.slice(0, 5);

  const visibleSkills = showAllSkills
    ? skills
    : skills.slice(0, 8);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.search}>
        <input
          type="text"
          placeholder="Введите запрос..."
          value={filters.titleOrDescription}
          onChange={(event) =>
            updateFilter("titleOrDescription", event.target.value)
          }
        />
      </div>

      <div className={styles.filterGroup}>
        <h4>Специализации</h4>

        <div className={styles.filterOptions}>
          {visibleSpecializations.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.filterButton} ${
                filters.specializationId.includes(item.id)
                  ? styles.active
                  : ""
              }`}
              onClick={() => toggleOption("specializationId", item.id)}
            >
              {item.title}
            </button>
          ))}
        </div>

        {specializations.length > 5 && (
          <button
            type="button"
            className={styles.showAll}
            onClick={() =>
              setShowAllSpecializations((prev) => !prev)
            }
          >
            {showAllSpecializations ? "Скрыть" : "Посмотреть все"}
          </button>
        )}
      </div>

      <div className={styles.filterGroup}>
        <h4>Навыки</h4>

        <div className={styles.filterOptions}>
          {visibleSkills.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.filterButton} ${
                filters.skills.includes(item.id) ? styles.active : ""
              }`}
              onClick={() => toggleOption("skills", item.id)}
            >
              {item.title}
            </button>
          ))}
        </div>

        {skills.length > 8 && (
          <button
            type="button"
            className={styles.showAll}
            onClick={() => setShowAllSkills((prev) => !prev)}
          >
            {showAllSkills ? "Скрыть" : "Посмотреть все"}
          </button>
        )}
      </div>

      <div className={styles.filterGroup}>
        <h4>Уровень сложности</h4>

        <div className={styles.filterOptions}>
          {complexityOptions.map((item) => {
            const isActive =
              filters.complexity.join(",") === item.value.join(",");

            return (
              <button
                key={item.label}
                type="button"
                className={`${styles.filterButton} ${
                  isActive ? styles.active : ""
                }`}
                onClick={() =>
                  updateFilter(
                    "complexity",
                    isActive ? [] : item.value
                  )
                }
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.filterGroup}>
        <h4>Рейтинг</h4>

        <div className={styles.filterOptions}>
          {ratingOptions.map((item) => (
            <button
              key={item}
              type="button"
              className={`${styles.filterButton} ${
                filters.rate.includes(item) ? styles.active : ""
              }`}
              onClick={() =>
                updateFilter(
                  "rate",
                  filters.rate.includes(item) ? [] : [item]
                )
              }
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.filterGroup}>
        <h4>Статус</h4>

        <div className={styles.filterOptions}>
          {statusOptions.map((item) => (
            <button
              key={item}
              type="button"
              className={`${styles.filterButton} ${
                selectedStatus === item ? styles.active : ""
              }`}
              onClick={() => setSelectedStatus(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

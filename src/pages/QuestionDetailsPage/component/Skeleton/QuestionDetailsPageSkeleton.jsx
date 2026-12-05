import styles from "./styles.module.css";

const QuestionPageSkeleton = () => {
  return (
    <main className={styles.page}>
      <div className={styles.container}>

        <div className={`${styles.backButton} skeleton`} />

        <div className={styles.content}>

          <section className={styles.questionsColumn}>

            <div className={styles.questionHeader}>
              <div className={`${styles.questionImage} skeleton`} />

              <div className={styles.headerInfo}>
                <div className={`${styles.titleLine} skeleton`} />
                <div className={`${styles.titleLineShort} skeleton`} />
                <div className={`${styles.subtitle} skeleton`} />
              </div>
            </div>

            <div className={styles.navigation}>
              <div className={`${styles.navItem} skeleton`} />
              <div className={`${styles.navItem} skeleton`} />
            </div>

            <div className={styles.answerCard}>
              <div className={`${styles.sectionTitle} skeleton`} />

              <div className={styles.textLines}>
                {Array.from({ length: 5 }).map((_, index) => (
                  <div
                    key={index}
                    className={`${styles.textLine} skeleton`}
                  />
                ))}
              </div>
            </div>

            <div className={styles.answerCard}>
              <div className={`${styles.sectionTitle} skeleton`} />

              <div className={styles.longText}>
                {Array.from({ length: 12 }).map((_, index) => (
                  <div
                    key={index}
                    className={`${styles.textLine} skeleton`}
                  />
                ))}
              </div>

              <div className={`${styles.expandButton} skeleton`} />
            </div>

          </section>

          <aside className={styles.sidebarColumn}>

            <div className={styles.detailsCard}>

              <div className={`${styles.detailHeading} skeleton`} />

              <div className={styles.detailGroup}>
                <div className={`${styles.smallTitle} skeleton`} />

                <div className={styles.tags}>
                  <div className={`${styles.tag} skeleton`} />
                  <div className={`${styles.tag} skeleton`} />
                </div>
              </div>

              <div className={styles.detailGroup}>
                <div className={`${styles.smallTitle} skeleton`} />

                <div className={styles.tags}>
                  <div className={`${styles.tag} skeleton`} />
                  <div className={`${styles.tag} skeleton`} />
                  <div className={`${styles.tag} skeleton`} />
                </div>
              </div>

              <div className={styles.detailGroup}>
                <div className={`${styles.smallTitle} skeleton`} />

                <div className={styles.keywordLines}>
                  <div className={`${styles.keyword} skeleton`} />
                  <div className={`${styles.keyword} skeleton`} />
                  <div className={`${styles.keyword} skeleton`} />
                </div>
              </div>

            </div>
          </aside>

        </div>
      </div>
    </main>
  );
};

export default QuestionPageSkeleton;

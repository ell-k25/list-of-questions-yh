import styles from "./styles.module.css";

const SkeletonGroup = ({ count = 5, width = "48%" }) => {
  return (
    <div className={styles.group}>
      <div className={`${styles.groupTitle} skeleton`} />

      <div className={styles.options}>
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className={`${styles.option} skeleton`}
            style={{ width }}
          />
        ))}
      </div>
    </div>
  );
};

const SidebarSkeleton = () => {
  return (
    <aside className={styles.sidebar}>
      <div className={`${styles.heading} skeleton`} />

      <SkeletonGroup count={5} width="48%" />
      <SkeletonGroup count={8} width="31%" />
      <SkeletonGroup count={5} width="23%" />
      <SkeletonGroup count={5} width="22%" />
    </aside>
  );
};

export default SidebarSkeleton;

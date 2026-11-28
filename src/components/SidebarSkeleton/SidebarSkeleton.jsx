import styles from "./styles.module.css";

const SkeletonGroup = ({ count, widths }) => {
  return (
    <div className={styles.group}>
      <div className={styles.groupTitle} />

      <div className={styles.options}>
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className={styles.option}
            style={{ width: widths[index % widths.length] }}
          />
        ))}
      </div>
    </div>
  );
};

const SidebarSkeleton = () => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.heading} />

      <SkeletonGroup
        count={5}
        widths={["48%", "48%", "48%", "48%", "48%"]}
      />

      <SkeletonGroup
        count={8}
        widths={["31%", "31%", "31%", "31%"]}
      />

      <SkeletonGroup
        count={5}
        widths={["23%", "23%", "23%", "23%"]}
      />

      <SkeletonGroup
        count={5}
        widths={["22%", "22%", "22%", "22%"]}
      />
    </aside>
  );
};

export default SidebarSkeleton;
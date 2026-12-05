import styles from "./styles.module.css";

const AuthorCard = ({ author }) => {
  return (
    <section className={styles.card}>
      {author.avatar && (
        <img
          className={styles.avatar}
          src={author.avatar}
          alt=""
        />
      )}

      <div className={styles.info}>
        <h3>{author.name}</h3>
        <p>{author.role}</p>
      </div>

      {author.description && (
        <p className={styles.description}>
          {author.description}
        </p>
      )}
    </section>
  );
};

export default AuthorCard;
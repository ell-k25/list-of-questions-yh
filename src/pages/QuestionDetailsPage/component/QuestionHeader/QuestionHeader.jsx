import styles from "./styles.module.css";

const QuestionHeader  = ({question}) => {
  return ( 
    <section className={styles.header}>
{question.imageSrc && (
  <img className={styles.image} src={question.imageSrc} alt='' />
)}

<div className={styles.info}>
  <h1>{question.title}</h1>

  {question.description && (
    <p>{question.description}</p>
  )}
</div>
    </section>
   );
}
 
export default QuestionHeader ;
function ScoreStep({ score, title, text }) {
  return (
    <article className="score-step">
      <div>{score}</div>
      <strong>{title}</strong>
      <p>{text}</p>
    </article>
  );
}

export default ScoreStep;

function InfoBlock({ label, title, text }) {
  return (
    <article className="info-block">
      <span>{label}</span>
      <strong>{title}</strong>
      <p>{text}</p>
    </article>
  );
}

export default InfoBlock;

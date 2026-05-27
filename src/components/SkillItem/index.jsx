import "./index.css";

const SkillItem = ({ eachItem }) => {
  const { title, imageUrl } = eachItem;
  return (
    <div className="skill-chip">
      <img className="skill-chip__icon" src={imageUrl} alt={title} loading="lazy" />
      <span className="skill-chip__label">{title}</span>
    </div>
  );
};

export default SkillItem;

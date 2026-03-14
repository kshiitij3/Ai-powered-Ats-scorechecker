interface ScoreBadgeProps {
  score: number;
}

const ScoreBadge: React.FC<ScoreBadgeProps> = ({ score }) => {
  let badgeStyle = "";
  let badgeText = "";

  if (score > 70) {
    badgeStyle = "bg-badge-green text-badge-green-text";
    badgeText = "Strong";
  } else if (score > 49) {
    badgeStyle = "bg-badge-yellow text-badge-yellow-text";
    badgeText = "Good Start";
  } else {
    badgeStyle = "bg-badge-red text-badge-red-text";
    badgeText = "Needs Work";
  }

  return (
    <div
      className={`score-badge ${badgeStyle} px-4 py-1 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105`}
    >
      {badgeText}
    </div>
  );
};

export default ScoreBadge;
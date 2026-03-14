import React from "react";
import ScoreGuage from "~/components/ScoreGuage";
import ScoreBadge from "~/components/ScoreBadge";

const Category = ({ title, score }: { title: string; score: number }) => {
  const textColor =
    score > 70
      ? "text-badge-green-text"
      : score > 49
      ? "text-badge-yellow-text"
      : "text-badge-red-text";

  return (
    <div className="resume-summary">
      <div className="category">

        <div className="flex items-center gap-3">
          <p className="text-xl font-medium text-dark-200">{title}</p>
          <ScoreBadge score={score} />
        </div>

        <p className="text-xl font-semibold">
          <span className={textColor}>{score}</span>
        </p>

      </div>
    </div>
  );
};

const Summary = ({ feedback }: { feedback: Feedback }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm w-full">

      <div className="flex items-center p-6 gap-8 border-b border-yellow-100">

        <ScoreGuage score={feedback.overallScore} />

        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold text-dark-200">
            Your Resume Score
          </h2>

          <p className="text-sm text-gray-500">
            This score is calculated based on the categories below.
          </p>
        </div>

      </div>

      <Category title="Tone & Style" score={feedback.toneAndStyle.score} />
      <Category title="Content" score={feedback.content.score} />
      <Category title="Structure" score={feedback.structure.score} />
      <Category title="Skills" score={feedback.skills.score} />

    </div>
  );
};

export default Summary;
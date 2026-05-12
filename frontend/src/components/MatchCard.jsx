import CandidateCard from "./CandidateCard";
import SkillBadge from "./SkillBadge";

const MatchCard = ({ job, candidates }) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
      <div className="flex flex-col justify-between gap-4 md:flex-row">
        <div>
          <h2 className="text-3xl font-bold text-cyan-400">
            {job.company}
          </h2>

          <p className="mt-2 text-lg text-slate-300">
            {job.role}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {job.required_skills.slice(0, 5).map((skill) => (
            <SkillBadge
              key={skill}
              skill={skill}
            />
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4">
        {candidates.map((candidate, index) => (
          <CandidateCard
            key={candidate.candidate}
            candidate={candidate}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default MatchCard;
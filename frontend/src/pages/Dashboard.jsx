import MatchCard from "../components/MatchCard";

const jobs = [
  {
    id: "JD-1",
    company: "Kakao",
    role: "ML Engineer",
    required_skills: [
      "Python",
      "Machine Learning",
      "Deep Learning",
      "TensorFlow"
    ]
  },
  {
    id: "JD-2",
    company: "Naver",
    role: "Backend Engineer",
    required_skills: [
      "Java",
      "Spring Boot",
      "Docker",
      "Kubernetes"
    ]
  },
  {
    id: "JD-3",
    company: "Line",
    role: "Frontend Engineer",
    required_skills: [
      "React",
      "TypeScript",
      "Node.js",
      "GraphQL"
    ]
  }
];

const Dashboard = ({ matches }) => {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto grid max-w-7xl gap-8">
        {jobs.map((job) => (
          <MatchCard
            key={job.id}
            job={job}
            candidates={matches[job.id] || []}
          />
        ))}
      </div>
    </section>
  );
};

export default Dashboard;
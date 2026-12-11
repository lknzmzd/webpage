const statusStyles = {
  Live: "border-green-500/30 bg-green-500/10 text-green-400",
  Operational: "border-green-500/30 bg-green-500/10 text-green-400",
  "Active Development":
    "border-blue-500/30 bg-blue-500/10 text-blue-400",
  "In Progress":
    "border-blue-500/30 bg-blue-500/10 text-blue-400",
  Prototype:
    "border-yellow-500/30 bg-yellow-500/10 text-yellow-400",
  Research:
    "border-purple-500/30 bg-purple-500/10 text-purple-400",
  Planned:
    "border-white/10 bg-white/5 text-white/50",
  Completed:
    "border-green-500/30 bg-green-500/10 text-green-400",
};

const ProjectStatus = ({ status }) => {
  const style = statusStyles[status] || statusStyles.Planned;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider ${style}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
};

export default ProjectStatus;
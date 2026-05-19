export default function MetricCard({ title, value, icon: Icon, onClick }) {
  return (
    <div className="metric-card" onClick={onClick} style={onClick ? { cursor: "pointer" } : {}}>
      <div>
        <span>{title}</span>
        <strong>{value}</strong>
      </div>
      <div className="metric-icon">
        <Icon size={24} />
      </div>
    </div>
  );
}
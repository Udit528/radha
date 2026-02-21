export default function PageHeader({ title, subtitle, align = "center" }) {
  return (
    <div className={`text-${align} mb-4`}>
      <div className="small-cap mb-2">Personal Brand</div>
      <h2 className="fw-bold mb-2">{title}</h2>
      {subtitle ? <p className="text-muted mb-0">{subtitle}</p> : null}
    </div>
  );
}

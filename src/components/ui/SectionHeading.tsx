export default function SectionHeading({
  kicker,
  title,
  lead,
  id,
  align = "start",
}: {
  kicker?: string;
  title: string;
  lead?: string;
  id?: string;
  align?: "start" | "center";
}) {
  return (
    <div className={`reveal mb-12 sm:mb-16 max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {kicker && <p className="kicker mb-4">{kicker}</p>}
      <h2 id={id} className="display-lg text-ivory">{title}</h2>
      {lead && <p className="lead mt-5">{lead}</p>}
    </div>
  );
}

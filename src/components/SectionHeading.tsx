export default function SectionHeading({
  eyebrow,
  title,
  as: Tag = "h2",
}: {
  eyebrow: string;
  title: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="mb-9">
      <p className="eyebrow">{eyebrow}</p>
      <Tag className="text-2xl font-bold tracking-wide md:text-4xl">
        {title}
      </Tag>
    </div>
  );
}

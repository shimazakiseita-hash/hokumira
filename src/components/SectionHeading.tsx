import Reveal from "./Reveal";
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
    <Reveal className="mb-9">
      <p className="eyebrow">{eyebrow}</p>
      <Tag className="text-2xl font-bold tracking-wide md:text-[2.25rem]">
        {title}
      </Tag>
    </Reveal>
  );
}

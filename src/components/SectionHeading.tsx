import EyebrowMark from "./EyebrowMark";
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
    <Reveal className="mb-6 md:mb-9">
      {eyebrow && <p className="eyebrow"><EyebrowMark />{eyebrow}</p>}
      <Tag className={`font-bold tracking-wide ${Tag === "h1" ? "text-[30px] md:text-[48px]" : "text-[24px] md:text-[34px]"}`}>
        {title}
      </Tag>
    </Reveal>
  );
}

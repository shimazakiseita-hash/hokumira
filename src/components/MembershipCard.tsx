import ButtonLink from "./ButtonLink";
type Member = { title: string; href: string; cta: string; color: string; benefit?: string; items: string[] };
export default function MembershipCard({ member, detailed = false }: { member: Member; detailed?: boolean }) {
  return <div className={`membership-card membership-${member.color} relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white p-7 pt-8 md:p-8 md:pt-9`}>
    <span aria-hidden="true" className="membership-bar absolute inset-x-0 top-0 h-1" />
    <h3 className="mb-5 font-bold text-primary">{member.title}</h3>
    {detailed ? <ul className="mb-8 list-disc space-y-4 pl-5 text-sm leading-[1.75] marker:text-accent">{member.items.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="mb-8 text-[15px] text-muted md:text-[16px]">{member.benefit}</p>}
    <div className="mt-auto"><ButtonLink href={member.href} variant="secondary">{member.cta}</ButtonLink></div>
  </div>;
}

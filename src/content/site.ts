import { SITE_URL } from "@/lib/site-url";

export const SITE_NAME = "一般社団法人北海道未来創生協会";
export const CONTACT_EMAIL = "info.hokumira@gmail.com";
export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  foundingDate: "2026-11-09",
  address: {
    "@type": "PostalAddress",
    postalCode: "107-0061",
    addressCountry: "JP",
    addressRegion: "東京都",
    addressLocality: "港区",
    streetAddress: "北青山2-7-26-801",
  },
  ...(!/TODO|example\.com/i.test(CONTACT_EMAIL) ? { email: CONTACT_EMAIL } : {}),
};
export const notFound = {
  eyebrow: "404",
  title: "ページが見つかりません",
  lead: "お探しのページは、移動または削除された可能性があります。",
  home: "トップページへ",
};
export const LOGO = {
  full: { src: "/logo.png", width: 1182, height: 894 },
  mark: { src: "/logo-mark.png", width: 282, height: 256 },
};
export const brand = { small: "一般社団法人", name: "北海道未来創生協会" };
export const nav = [
  { href: "/", label: "TOP" },
  { href: "/about", label: "協会について" },
  { href: "/business", label: "事業紹介" },
  { href: "/supporters", label: "協力者" },
  { href: "/contact", label: "お問い合わせ" },
];
export const ui = {
  more: "詳しく見る",
  membershipMore: "会員制度について詳しく見る",
  contact: "お問い合わせ",
  skip: "本文へスキップ",
  menu: "メニュー",
  close: "メニューを閉じる",
  mainItems: "主な内容",
  privacy: "プライバシーポリシー",
  copyright: "© 2026 一般社団法人北海道未来創生協会",
  required: "必須",
  optional: "任意",
};
export const intro = [
  "一般社団法人北海道未来創生協会は、高校生・大学生・企業・自治体・教育機関など、多様な主体がつながり、北海道の未来をともにつくる共創の場です。",
  "講演や交流をきっかけに、互いの想いや地域の課題に触れ、学びを深め、具体的な行動や共同プロジェクトへとつなげます。",
  "北海道で暮らす人も、道外から関わる人も、これから新たな一歩を踏み出す人も。それぞれの経験や強みを持ち寄り、北海道の可能性を広げていきます。",
];
export const news = [{ date: "2026-11-09", title: "一般社団法人北海道未来創生協会を設立しました。" }];
export const marquee = "HOKKAIDO MIRAI SOSEI ASSOCIATION";
export const home = {
  // 改行位置で区切る
  catchcopy: ["北海道への想いが集い、", "新たな可能性が動き出す。"],
  lead: "高校生・大学生、企業、自治体、教育機関。立場や世代、地域を越えて想いを持ち寄り、北海道の未来をつくる挑戦を、ともに生み出します。",
  resultsNote: "※協会設立前、学生団体Hokkaidonorsとしての実績です",
};
export const headings = {
  news: { eyebrow: "NEWS", title: "お知らせ" },
  about: { eyebrow: "ABOUT", title: "協会について" },
  business: { eyebrow: "BUSINESS", title: "事業紹介" },
  supporters: { eyebrow: "SUPPORTERS", title: "協力者の皆さま" },
  results: { eyebrow: "RESULTS", title: "先行実績" },
  contact: { eyebrow: "CONTACT", title: "お問い合わせ" },
  vision: { eyebrow: "VISION", title: "私たちが目指す未来" },
  overview: { eyebrow: "OVERVIEW", title: "協会概要" },
  membership: { eyebrow: "MEMBERSHIP", title: "会員制度" },
  privacy: { eyebrow: "PRIVACY POLICY", title: "プライバシーポリシー" },
};
export const about = {
  vision:
    "北海道を想う人と組織が、立場や世代、地域を越えてつながり、ともに挑戦し、北海道の新たな未来を生み出す社会へ。",
  lead: intro[0],
  overview: [
    { label: "名称", value: SITE_NAME },
    { label: "代表理事", value: "椎原心音" },
    { label: "理事", value: "芳賀翔大、山城叶愛" },
    { label: "所在地", value: "〒107-0061 東京都港区北青山2-7-26-801" },
    { label: "設立日", value: "2026年11月9日" },
    {
      label: "活動目的",
      value:
        "多様な主体の連携を通じた、北海道の次世代育成と新たな挑戦・事業の創出",
    },
  ],
};
export const supportersCopy = {
  lead: "北海道未来創生協会の活動にご協力いただいている皆さまをご紹介します。",
};
export const supporters = [
  {
    name: "百瀬公朗",
    affiliation: "上智大学 教授",
    message: "私自身、北海道を訪れる機会も多く、その豊かな地域資源や、地域が持つ大きな可能性を感じています。若い世代が主体となり、地域や企業、人をつなぎながら北海道の未来を切り拓いていくことは、非常に意義のある取り組みだと考えています。北海道未来創生協会の今後の活動とさらなる発展を応援しています。",
    photo: { src: "/images/supporters/momose.jpg", width: 800, height: 1000, alt: "百瀬公朗さんの写真" },
  },
];
export type Business = {
  id: string;
  number: string;
  title: string;
  summary: string;
  description: string;
  items: string[];
  status: "" | "準備中" | "実施予定";
};
export const businesses: Business[] = [
  {
    id: "education",
    number: "01",
    title: "次世代育成・教育支援事業",
    summary:
      "高校・大学での講演や対話を通じて、若者が多様な生き方や地域との関わり方に出会う機会をつくります。",
    description:
      "高校・大学での講演や対話を通じて、若者が多様な生き方や地域との関わり方に出会う機会をつくります。北海道や地域に関わる経営者・起業家などを招き、学びを自らの挑戦につなげます。",
    items: [
      "高校・大学での講演、キャリア教育",
      "探究学習、アントレプレナーシップ教育",
      "地域で活躍するロールモデルとの対話",
    ],
    status: "",
  },
  {
    id: "career",
    number: "02",
    title: "交流・キャリア形成支援事業",
    summary:
      "学生・企業・自治体などが出会い、互いの想いや取り組みを知る場をつくります。",
    description:
      "学生・企業・自治体などが出会い、互いの想いや取り組みを知る場をつくります。講演会や交流イベント、インターン情報の提供を通じて、継続的な関係や次の行動につなげます。",
    items: [
      "講演会、交流イベントの企画・運営",
      "学生と企業の対話機会の創出",
      "インターン情報の提供、企業理解の促進",
    ],
    status: "",
  },
  {
    id: "creation",
    number: "03",
    title: "地域共創・事業創出支援事業",
    summary:
      "企業や自治体が持つ地域課題と、学生をはじめとする多様な人材の視点・強みをつなぎます。",
    description:
      "企業や自治体が持つ地域課題と、学生をはじめとする多様な人材の視点・強みをつなぎます。課題への提案から実践まで、ともに取り組むプロジェクトの創出を目指します。",
    items: [
      "企業・自治体の課題をテーマにした共同プロジェクト",
      "道内外の企業や人材の連携機会づくり",
      "北海道に継続して関わるネットワークの形成",
    ],
    status: "",
  },
];
export const businessCopy = {
  note: "計画段階の内容は『実施予定』『準備中』と明記しています。",
  feeNote: "会費・開催頻度・各特典の提供条件は、確定後に掲載します。",
};
export const memberships: { title: string; benefit: string; items: string[]; href: string }[] = [
  {
    title: "学生会員",
    benefit: "会員様はイベント参加費無料！経営者や社会人、同世代の仲間と出会い、将来の選択肢が広がります。",
    items: [
      "協会主催イベントへの無料参加",
      "インターン情報の閲覧",
      "企業や地域と関わる機会の提供",
    ],
    href: "/contact?type=student",
  },
  {
    title: "道内法人会員",
    benefit: "高校・大学での講演や学生との交流を通じて、自社の認知を広げ、将来の採用につなげられます。道外含む企業・自治体・首都圏大学との連携による事業創出も目指せます。",
    items: [
      "講演、取り組み発信の機会",
      "学生との交流、採用に向けた関係づくり",
      "他企業や自治体との連携機会",
    ],
    href: "/contact?type=company",
  },
  {
    title: "道外法人会員",
    benefit: "高校・大学での講演を通じて、北海道に関わる自社の取り組みを学生に伝え、認知向上につなげられます。道内企業との連携で、新規事業や販路開拓も目指せます。",
    items: [
      "北海道への関わりをテーマとした講演、発信の機会",
      "道内企業との連携、新たな事業機会の創出",
      "学生との交流、採用に向けた関係づくり",
    ],
    href: "/contact?type=company",
  },
];
export const resultsPhoto = {
  src: "/images/results-group.jpg",
  width: 2000,
  height: 933,
  alt: "学生団体Hokkaidonorsのメンバーの集合写真",
};

export const results: { figures: { value: string; unit: string; label: string }[]; text: string; image: string | null }[] =
  [
    // TODO: 実績画像を差し替え
    {
      figures: [{ value: "20", unit: "名", label: "高校生" }, { value: "8", unit: "社", label: "企業" }],
      text: "高校生20名と企業8社の交流を実施。参加後には、学生団体の設立、企業課題への自主提案、商業SNSの立ち上げなどの行動が見られました。",
      image: null,
    },
    {
      figures: [{ value: "50", unit: "名", label: "参加学生" }],
      text: "学生50名が参加する企業との採用イベントを実施。学生3名が企業説明会に応募しました。",
      image: null,
    },
  ];
export const inquiryTypes = [
  { value: "student", label: "学生・個人" },
  { value: "company", label: "企業" },
  { value: "government", label: "自治体" },
  { value: "school", label: "教育機関" },
  { value: "other", label: "その他" },
];
export const contact = {
  topicsHeading: "こんなご相談をお待ちしています",
  topics: [
    { label: "学生・個人", text: "イベントへの参加や、協会の活動へのご関心" },
    { label: "企業", text: "会員制度、学校での講演や学生との交流について" },
    { label: "自治体", text: "地域の課題解決に向けた連携のご相談" },
    { label: "教育機関", text: "講演・キャリア教育プログラムのご相談" },
  ],
  flowHeading: "お問い合わせの流れ",
  flow: ["フォームから送信", "担当者よりメールでご連絡", "ご相談・お打ち合わせ"],
  emailHeading: "メールでのお問い合わせ",
  backHome: "TOPへ戻る",
  placeholders: {
    name: "例：北海道 太郎",
    organization: "例：〇〇大学／〇〇株式会社",
    email: "例：info@example.com",
    message: "ご相談内容をご自由にご記入ください",
  },
  lead: "学生・企業・自治体・教育機関の皆さまからのご相談を受け付けています。",
  mailto: "メールでお問い合わせ",
  mailNote: "お問い合わせは、メールにて受け付けています。",
  loading: "読み込み中…",
  labels: {
    type: "お問い合わせ種別",
    name: "お名前",
    organization: "所属（学校名・企業名・団体名など）",
    email: "メールアドレス",
    message: "お問い合わせ内容",
    consent: "プライバシーポリシーへの同意",
    honeypot: "この欄は入力しないでください",
  },
  consentAfter: "に同意する",
  submit: "送信する",
  submitting: "送信中…",
  success: "お問い合わせを送信しました。ご連絡ありがとうございます。",
  error: "送信できませんでした。時間をおいて、もう一度お試しください。",
  errors: {
    type: "お問い合わせ種別を選択してください。",
    name: "お名前を入力してください。",
    email: "正しいメールアドレスを入力してください。",
    message: "お問い合わせ内容を入力してください。",
    consent: "プライバシーポリシーへの同意が必要です。",
  },
};
export const privacy = {
  date: "制定日 2026年11月17日",
  lead: "当協会は、個人情報を適切に取り扱い、保護に努めます。",
  sections: [
    {
      title: "取得する情報",
      text: "お問い合わせの際に、お名前、所属、メールアドレス、お問い合わせ内容などの情報を取得します。",
    },
    {
      title: "利用目的",
      text: "取得した情報は、お問い合わせへの回答、必要なご連絡、協会の活動に関するご案内のために利用します。",
    },
    {
      title: "第三者提供",
      text: "法令に基づく場合を除き、ご本人の同意なく個人情報を第三者に提供しません。",
    },
    {
      title: "安全管理",
      text: "個人情報の漏えい、紛失、不正アクセスを防ぐため、適切な安全管理に努めます。",
    },
    {
      title: "アクセス解析",
      text: "本サイトでは、利用状況を把握し改善に役立てるため、Vercel Analyticsを利用しています。Cookieは使用せず、個人を特定する情報は収集しません。",
    },
    {
      title: "お問い合わせ窓口",
      text: "個人情報の取り扱いに関するお問い合わせは、以下のメールアドレスまでご連絡ください。",
      showEmail: true,
    },
    {
      title: "改定",
      text: "本ポリシーは、必要に応じて改定し、本サイトに掲載します。",
    },
  ],
};
export const seo = {
  description:
    "北海道への想いが集い、新たな可能性が動き出す。高校生・大学生、企業、自治体、教育機関とともに北海道の未来をつくる、一般社団法人北海道未来創生協会の公式サイトです。",
  pages: {
    home: { title: SITE_NAME, description: home.lead },
    about: { title: headings.about.title, description: intro[0] },
    business: {
      title: headings.business.title,
      description:
        "次世代育成・教育支援、交流・キャリア形成支援、地域共創・事業創出支援の3つの事業をご紹介します。",
    },
    supporters: { title: headings.supporters.title, description: supportersCopy.lead },
    contact: { title: headings.contact.title, description: contact.lead },
    privacy: { title: headings.privacy.title, description: privacy.lead },
  },
  titleTemplate: `%s｜${SITE_NAME}`,
};

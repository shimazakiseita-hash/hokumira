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
  { href: "/contact", label: "お問い合わせ" },
];
export const ui = {
  more: "詳しく見る",
  pageContents: "ページ内の目次",
  predecessorMore: "前身団体での取り組みを見る",
  membershipFeeNote: "会費・各特典の提供条件は、確定後に掲載します。",
  governmentHeading: "自治体の皆さまへ",
  governmentContact: "自治体のご相談はこちら",
  expand: "+",
  collapse: "−",
  achievementCount: "（{count}件）",
  advisorLink: "顧問紹介を見る",
  membersLink: "理事紹介を見る",
  supportersLink: "協力者の皆さまを見る",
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
export const news = [
  { date: "2026-11-21", title: "北海道企業と道産子学生の交流会を開催しました。", href: "/business#result-exchange" },
  { date: "2026-11-09", title: "一般社団法人北海道未来創生協会を設立しました。", href: null },
  { date: "2026-08-01", title: "設立メンバーが、富良野市後援の高校生向け探究プログラムを実施しました。", href: "/business#result-furano" },
];
export const marquee = "HOKKAIDO MIRAI SOSEI ASSOCIATION";
export const home = {
  // 改行位置で区切る
  catchcopy: ["北海道への想いが集い、", "新たな可能性が動き出す。"],
  lead: "高校生・大学生、企業、自治体、教育機関。立場や世代、地域を越えて想いを持ち寄り、北海道の未来をつくる挑戦を、ともに生み出します。",
};
export const headings = {
  news: { eyebrow: "NEWS", title: "お知らせ" },
  about: { eyebrow: "ABOUT", title: "協会について" },
  business: { eyebrow: "BUSINESS", title: "事業紹介" },
  supporters: { eyebrow: "SUPPORTERS", title: "協力者の皆さま" },
  results: { eyebrow: "RESULTS", title: "活動実績" },
  partners: { eyebrow: "", title: "前身団体における連携・協働実績" },
  predecessor: { eyebrow: "", title: "前身団体での取り組み" },
  contact: { eyebrow: "CONTACT", title: "お問い合わせ" },
  mvv: { eyebrow: "MVV", title: "ミッション・ビジョン・バリュー" },
  hokkaidoTeam: { eyebrow: "HOKKAIDO TEAM", title: "北海道運営" },
  advisor: { eyebrow: "ADVISOR", title: "顧問" },
  members: { eyebrow: "MEMBERS", title: "理事・顧問紹介" },
  overview: { eyebrow: "OVERVIEW", title: "協会概要" },
  membership: { eyebrow: "MEMBERSHIP", title: "会員制度" },
  privacy: { eyebrow: "PRIVACY POLICY", title: "プライバシーポリシー" },
};
export const partners = {
  logos: [
    { kind: "municipality", name: "標茶町", src: "/images/partners/shibecha.jpg", width: 816, height: 484 },
    { kind: "municipality", name: "しべ推し（標茶町）", src: "/images/partners/shibeoshi.jpg", width: 816, height: 765 },
    { kind: "municipality", name: "石狩市", src: "/images/partners/ishikari.jpg", width: 328, height: 160 },
    { kind: "company", name: "中野マルイ", src: "/images/partners/nakano-marui.svg", width: 937, height: 128 },
    { kind: "company", name: "北海道文化放送（UHB）", src: "/images/partners/uhb.jpg", width: 543, height: 90 },
    { kind: "company", name: "北海道新聞社 東京支社" },
    { kind: "company", name: "株式会社ブルーブロッサム", src: "/images/partners/blue-blossom.jpg", width: 816, height: 168 },
    { kind: "company", name: "WINDOW", src: "/images/partners/window.jpg", width: 514, height: 494 },
    { kind: "company", name: "カレー食堂 心", src: "/images/partners/cocoro.jpg", width: 816, height: 262 },
    { kind: "company", name: "ソダツクル", src: "/images/partners/sodatsukuru.jpg", width: 816, height: 207 },
    { kind: "company", name: "BaseMe", src: "/images/partners/baseme.jpg", width: 816, height: 166 },
    { kind: "company", name: "風牧場", src: "/images/partners/kaze-farm.jpg", width: 658, height: 656 },
  ],
  venue: { label: "会場協賛", name: "EZOHUB TOKYO", src: "/images/partners/ezohub-tokyo.jpg", width: 816, height: 807 },
};
export type PredecessorItem = {
  category: string;
  text: string;
  href?: string;
  hrefLabel?: string;
  image?: { src: string; width: number; height: number; alt: string };
};
export const predecessor = {
  lead: "協会の前身である学生団体 Hokkaidonors として、企業・自治体の皆さまや学生とともに取り組んできた活動です。",
  link: { label: "Hokkaidonors の活動を見る", href: "https://hokkaidonors.com/activities" },
  prev: "前へ",
  next: "次へ",
  items: [
    { category: "教育・ワークショップ", text: "木育の考え方を広める林業ワークショップを開催しました。", image: { src: "/images/predecessor/mokuiku.jpg", width: 1200, height: 900, alt: "木育ワークショップの参加者の集合写真" } },
    { category: "教育・ワークショップ", text: "道南スギを使ったコースター作りを都内で開催しました。", image: { src: "/images/predecessor/coaster.jpg", width: 1143, height: 857, alt: "木製コースター作りの材料と作業の様子" } },
    { category: "教育・ワークショップ", text: "【富良野市後援】富良野市の高校生を対象に、アントレプレナーシップ教育プログラムを実施しました。", image: { src: "/images/predecessor/furano.jpg", width: 1200, height: 900, alt: "FURANO起業家ゼミの運営メンバーの集合写真" } },
    { category: "教育・ワークショップ", text: "NoMaps2026にて道内外の大学生が交流する事業立案ワークショップを開催しました。", image: { src: "/images/predecessor/nomaps.jpg", width: 1200, height: 900, alt: "NoMaps2026のワークショップ参加者の集合写真" } },
    { category: "企業・自治体との共創", text: "札幌市東京事務所様と大学生で事業立案ワークショップを実施しました。", image: { src: "/images/predecessor/sapporo.jpg", width: 1200, height: 900, alt: "札幌市とのワークショップ参加者の集合写真" } },
    { category: "企業・自治体との共創", text: "石狩市東京事務所様と大学生で事業立案ワークショップを実施しました。", image: { src: "/images/predecessor/ishikari.jpg", width: 1200, height: 900, alt: "石狩市とのワークショップ参加者の集合写真" } },
    { category: "企業・自治体との共創", text: "北海道新聞社東京支社様と大学生で事業立案ワークショップを実施しました。", image: { src: "/images/predecessor/doshin.jpg", width: 1200, height: 900, alt: "北海道新聞社とのワークショップでの記念写真" } },
    { category: "企業・自治体との共創", text: "ANAあきんど様と大学生で事業立案ワークショップを実施しました。", image: { src: "/images/predecessor/ana.jpg", width: 1200, height: 900, alt: "ANAあきんどとのワークショップ参加者の集合写真" } },
    { category: "企業・自治体との共創", text: "北海道文化放送UHB様と大学生で事業立案ワークショップを実施しました。", image: { src: "/images/predecessor/uhb.jpg", width: 1200, height: 900, alt: "北海道文化放送とのワークショップ参加者の集合写真" } },
    { category: "企業・自治体との共創", text: "株式会社ベースミー様と大学生で事業立案ワークショップを実施しました。", image: { src: "/images/predecessor/baseme.jpg", width: 1104, height: 828, alt: "ベースミーとのワークショップ参加者の集合写真" } },
    { category: "北海道の魅力発信", text: "錦糸町マルイにて北海道ふるさと納税祭を開催しました。", image: { src: "/images/predecessor/marui.jpg", width: 991, height: 743, alt: "錦糸町マルイの催事に並ぶ北海道の商品" } },
    { category: "北海道の魅力発信", text: "北海道のソウルフード「スープカレー」のお料理教室を開催しました。", image: { src: "/images/predecessor/soup-curry-class.jpg", width: 1200, height: 900, alt: "スープカレーのお料理教室で調理する参加者" } },
    { category: "北海道の魅力発信", text: "カレー食堂心様の店舗にて、コラボメニューが販売されました！", image: { src: "/images/predecessor/collab-menu.jpg", width: 1108, height: 831, alt: "カレー食堂心のコラボメニューのスープカレー" } },
    { category: "北海道の魅力発信", text: "北海道札幌市ふるさと納税公式アカウントにて、北海道の飲食店にコラボ取材させて頂きました！", href: "https://www.instagram.com/reel/DS2IsPijz4o/", hrefLabel: "リールを見る", image: { src: "/images/predecessor/furusato-reel.jpg", width: 1200, height: 900, alt: "取材先の店舗での記念写真" } },
    { category: "農業体験", text: "千葉に畑を購入し、北海道産のサツマイモを栽培しました。", image: { src: "/images/predecessor/sweet-potato.jpg", width: 1200, height: 900, alt: "畑でサツマイモの苗を植えるメンバー" } },
    { category: "農業体験", text: "育てたサツマイモの収穫祭を実施しました。", image: { src: "/images/predecessor/harvest.jpg", width: 1200, height: 900, alt: "どなーず農園で収穫したサツマイモを持つメンバー" } },
    { category: "行政・政策", text: "北海道庁を表敬訪問致しました。", image: { src: "/images/predecessor/docho.jpg", width: 1089, height: 817, alt: "北海道庁への表敬訪問での集合写真" } },
    { category: "行政・政策", text: "立憲民主党の政党本部にて、代表理事が政策提言を実施しました。", image: { src: "/images/predecessor/policy.jpg", width: 759, height: 569, alt: "立憲民主党本部の演台で話す代表理事" } },
    { category: "任命", text: "EZOHUB TOKYOのアンバサダーに就任致しました。", image: { src: "/images/predecessor/ezohub.jpg", width: 1108, height: 831, alt: "EZOHUB TOKYOの入口のサイン" } },
    { category: "任命", text: "万博主催催事にて、学生団体北海道大使に任命されました。", image: { src: "/images/predecessor/ambassador.jpg", width: 1200, height: 900, alt: "認定証を持つ学生活動大使の集合写真" } },
  ] satisfies PredecessorItem[],
};
export const about = {
  lead: intro[0],
  overview: [
    { label: "名称", value: SITE_NAME },
    { label: "代表理事", value: "椎原心音" },
    { label: "顧問", value: "戸田裕昭" },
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
export const mvv = {
  mission: {
    label: "Mission｜存在意義",
    text: "各地に広がる北海道とのつながりを、つながりだけで終わらせず、北海道の未来をつくる力に変える。",
  },
  vision: {
    label: "Vision｜目指す未来",
    text: "各地で培われた知見・経験・可能性が持続的に還元され、北海道を豊かにする社会。",
  },
  valueLabel: "Value｜価値観・行動指針",
  values: [
    { title: "垣根を越える", description: "地域・世代・組織・立場の垣根を越え、多様な人や知見をつなぎ、新たな可能性を生み出す。" },
    { title: "現状を直視する", description: "現場の声や一次情報を大切にし、地域が抱える本質的な課題と向き合う。" },
    { title: "当事者意識を持つ", description: "地域の未来を誰かに委ねるのではなく、自分事として捉え、自ら考え、行動する。" },
    { title: "地方創生を身近にする", description: "地方創生を一部の人だけが担う特別なものにせず、誰もがそれぞれの場所や立場から関われるものにする。" },
    { title: "信頼を積み重ねる", description: "関わるすべての人や組織に誠実に向き合い、一つひとつの行動を通じて、持続的な信頼関係を築く。" },
    { title: "若者の可能性を信じる", description: "若者の持つ意志や発想、挑戦する力を信じ、その可能性を最大限に発揮できる機会をつくる。" },
  ],
};
export const hokkaidoTeam = {
  achievementsHeading: "主な活動実績",
  members: [
    {
      name: "藤森 功成", role: "現地統括／北海道大学",
      photo: { src: "/images/members/fujimori.jpg", width: 480, height: 600, alt: "北海道運営の藤森功成" },
      catch: "札幌を強く、北海道を強く、面白く",
      message: "北海道は国内外の知恵と技術を冬の暮らしや農業に取り入れ、独自の文化と産業を育んできました。全国に共通する社会課題が早くから表れる地域でもあります。先人が試行錯誤を重ねて築いた、日本の文化と経済を支える北海道の力を受け継ぎ、道内の若者が地域の課題に挑める機会を増やしていきます。",
      achievements: [
        { title: "SHAKE H 2026 学生統括", description: "STARTUP HOKKAIDO実行委員会主催の国際カンファレンス。約30か国・延べ約2,700人参加。" },
        { title: "HOKKAIDO INNOVATION WEEK 2025", description: "サイドイベント「THE NORTHERN CHALLENGE」運営。" },
        { title: "2025年 北大祭 全体統括", description: "「北大短角牛を応援し隊」を統括。売上134万円。" },
        { title: "NoMaps 2025 登壇", description: "教育セッションに登壇。" },
        { title: "中学・高校で計5回講演", description: "札幌西高校1回、札幌国際情報高校2回、札幌市立月寒中学校1回、立命館慶祥中学校1回。" },
        { title: "高校生向けアントレプレナーシップ教育", description: "北海道大学で高校生向けイベントを計4回主催・共催。" },
        { title: "学生コミュニティ「北の結」主宰", description: "道内の大学を巡り、起業や新規事業に関心のある学生をつなぐ交流会を企画。初回は12月6日に北海道大学で開催。" },
      ],
    },
    {
      name: "西澤 優", role: "北星学園大学",
      photo: { src: "/images/members/nishizawa.jpg", width: 374, height: 467, alt: "北海道運営の西澤優" },
      catch: "北海道で受け継ぎたいもの、育てたい機会",
      message: "将来は北海道で110年以上続く鮮魚店を継ぎ、経営を担います。留学や道外での就職で得た経験を北海道に還元したいという思いから、協会の理念に共感しています。学生団体の運営やアントレプレナーシップ活動で築いた道内の学生とのつながりを生かし、北海道内外の人材や企業をつなぎ、次世代の挑戦を後押しする環境づくりに取り組みます。",
      achievements: [
        { title: "学生団体A.R.N. 札幌支部長", description: "札幌・東京・大阪で活動し、団体全体で累計25回開催、744名参加。道内の高校生・大学生の交流機会を創出。" },
        { title: "NoMaps STUDENTS 2026", description: "イベントの主催・モデレーターを担当。" },
        { title: "HSFC認定学生アンバサダー", description: "アントレプレナーシップ学生アンバサダーに選出。" },
        { title: "進路探究セミナー2025 登壇", description: "北ガスアリーナ札幌46で、市立高校7校の生徒約2,000名に登壇。" },
        { title: "トビタテ！留学JAPAN 高校生コース第10期生", description: "国の留学支援に採択。豪州で探究活動を行い、道内外の留学生・高校生とのネットワークを形成。" },
      ],
    },
    {
      name: "神 竣也", role: "北星学園大学",
      photo: { src: "/images/members/jin.jpg", width: 536, height: 670, alt: "北海道運営の神竣也" },
      catch: "北海道の学生が、次の一歩を踏み出せる場を",
      message: "約1か月のシドニー留学で、自分から送った一通のメッセージが現地で働く方との出会いと、帰国後の大学での交流会につながりました。私自身も、将来は海外で働きたいと考えています。協会では、道内外や海外で働く方に、今の仕事との出会いや学生時代の経験を直接聞ける場をつくり、北海道の学生が「自分もやってみよう」と一歩を踏み出すきっかけを届けます。",
      achievements: [
        { title: "野球部での主将・副主将経験", description: "高校で約100人の部員をまとめる主将を務め、大学では準硬式野球部の副主将として全国大会に出場。北海道選抜としても2試合にフル出場。" },
        { title: "約1か月のシドニー留学", description: "現地のLinkedIn社員に自ら連絡し、オフィス訪問を実現。シドニー大学の学生との交流プログラムでもリーダーを務めた。" },
        { title: "北星学園大学での交流企画", description: "留学中の出会いをきっかけに、同大学の卒業生でLinkedInに勤務する方を招き、学生が直接話を聞ける交流会を開催。" },
        { title: "Red Bull Japanでの学生インターン", description: "札幌を中心にStudent Marketeerとして活動。教授の許可を得て約70人の講義で各席にレッドブルを用意し、学生だけに開缶時刻を伝えて一斉に開ける企画を実施。" },
      ],
    },
  ],
};
export const supportersCopy = {
  quoteMark: "“",
  lead: "北海道未来創生協会の活動にご協力いただいている皆さまをご紹介します。",
};
export const supporters = [
  {
    name: "百瀬公朗",
    affiliation: "上智大学 教授",
    message: "私自身、北海道を訪れる機会も多く、その豊かな地域資源や、地域が持つ大きな可能性を感じています。若い世代が主体となり、地域や企業、人をつなぎながら北海道の未来を切り拓いていくことは、非常に意義のある取り組みだと考えています。北海道未来創生協会の今後の活動とさらなる発展を応援しています。",
    excerpt: "若い世代が主体となり、地域や企業、人をつなぎながら北海道の未来を切り拓いていくことは、非常に意義のある取り組みだと考えています。",
    photo: { src: "/images/supporters/momose.jpg", width: 800, height: 1000, alt: "百瀬公朗さんの写真" },
  },
];
export const businesses = [
  {
    id: "education", number: "01", title: "道内の高校・大学での教育支援",
    summary: "探究学習の講師派遣や、キャリア・起業をテーマとした講演・実践プログラムを提供します。",
    leads: ["探究学習の講師派遣や、キャリア・起業をテーマとした講演・実践プログラムを提供します。"],
    items: ["初年度は3件の実施が目標", "富良野市で高校生向けに先行実施。札幌市内の高校や大学との連携に向けて現在調整中。"],
  },
  {
    id: "exchange", number: "02", title: "首都圏の北海道出身学生との交流",
    summary: "北海道での事業や地域活動に意欲のある学生と、北海道の企業・事業家が出会う機会をつくります。",
    leads: ["北海道での事業や地域活動に意欲のある学生と、北海道の企業・事業家が出会う機会をつくります。", "企業との対話を、インターンや共同企画のきっかけにつなげます。"],
    items: [],
  },
];
export const businessCopy = {
  result: "実績",
  membership: { eyebrow: "MEMBERSHIP", title: "会員・教育機関の皆さまへ" },
  membershipSub: "参加や連携を通じて得られる機会",
  feeNote: "会費・開催頻度・各特典の提供条件は、確定後に掲載します。",
};
export const futureDay = {
  title: "HOKKAIDO FUTURE DAY", sub: "北海道で開催する会員限定交流会｜開催構想", badge: "開催構想", statBadge: "想定", flowHeading: "1日の流れ",
  stats: [{ value: "2か月に1回", label: "北海道での開催頻度（想定）" }, { value: "30名以上", label: "意欲のある高校生・大学生の参加を想定" }],
  flow: [
    { time: "昼", title: "選抜会員による講演", body: "選抜された会員のみが登壇し、事業や挑戦の経験を共有します。" },
    { time: "夕方", title: "テーマ別の対話", body: "学生・企業・事業家が、地域課題や関心を持ち寄ります。" },
    { time: "夜", title: "会員交流", body: "学生・企業・事業家が交流し、今後の連携や企画の接点をつくります。" },
  ],
};
export const memberships: { title: string; benefit: string; items: string[]; href: string; cta: string; color: string }[] = [
  {
    title: "学生会員", cta: "学生会員について相談する", color: "accent",
    benefit: "会員様はイベント参加費無料！経営者や社会人、同世代の仲間と出会い、将来の選択肢が広がります。",
    items: [
      "協会主催イベントに無料で参加",
      "企業のインターン情報に触れる機会",
      "会員が提供するサービスの優先利用",
      "活動への協賛金を得る機会",
    ],
    href: "/contact?type=student",
  },
  {
    title: "道内法人会員", cta: "法人会員について相談する", color: "primary",
    benefit: "高校・大学での講演や学生との交流を通じて、自社の認知を広げ、将来の採用につなげられます。道外含む企業・自治体・首都圏大学との連携による事業創出も目指せます。",
    items: [
      "首都圏の意欲ある北海道出身学生との接点",
      "道内の大学・高校での講演機会",
      "道内と道外双方からの採用支援",
      "学生向けの割引・優待を通じた、自社サービスの利用者拡大",
    ],
    href: "/contact?type=company",
  },
  {
    title: "道外法人会員", cta: "法人会員について相談する", color: "sub",
    benefit: "高校・大学での講演を通じて、北海道に関わる自社の取り組みを学生に伝え、認知向上につなげられます。道内企業との連携で、新規事業や販路開拓も目指せます。",
    items: [
      "道内の大学・高校での講演機会",
      "道内企業との連携や北海道での事業機会の創出支援",
      "北海道に関わる自社の取り組みの認知拡大",
      "学生向けの割引・優待を通じた、自社サービスの利用者拡大",
    ],
    href: "/contact?type=company",
  },
];
export const educationMembership = {
  title: "高校・大学などの教育機関", cta: "講師派遣・連携を相談する", color: "education", items: ["探究学習・キャリア教育への講師派遣", "上京した生徒・学生への生活支援"], href: "/contact?type=school",
};
export const activityResults = [
  {
    id: "result-furano", title: "富良野の高校生への探究支援", meta: "2026年8月1日・2日｜富良野市後援",
    images: [{ src: "/images/results/furano.jpg", width: 1324, height: 746, alt: "富良野での探究プログラムに参加した高校生と大学生の集合写真" }],
    facts: ["参加：24名（高校生17名・大学生等7名）", "内容：地域課題を題材に事業プランを考案・発表"],
    caption: "アンケート結果（19件）",
    stats: [{ value: "8.9", unit: "/ 10", label: "平均満足度" }, { value: "94.7", unit: "%", label: "満足度8点以上（18件）" }, { value: "12", unit: "/ 19件", label: "再参加希望（条件付き7件）" }],
    subheading: "参加をきっかけに、事業化へ動き出した高校生",
    body: "プログラム後、自分たちで事業を始めようと動き出した高校生が生まれました。北海道の地域資源に新たな可能性を見いだす若者や、首都圏への販路拡大に取り組む地域事業者との出会いにもつながりました。",
    closing: "学びを、若者自身の挑戦と地域事業者との接点につなげました。",
    note: "※協会設立前に、設立メンバーが実施した取り組みです。",
  },
  {
    id: "result-exchange", title: "北海道企業と道産子学生の交流", meta: "2026年11月21日｜北海道未来創生協会 企画",
    images: [{ src: "/images/results/exchange-1.jpg", width: 933, height: 700, alt: "北海道企業と道産子学生の交流会の集合写真" }],
    facts: [], caption: "", stats: [], subheading: "",
    body: "北海道の企業の担当者から経営理念を伺い、協会が企画したワークを通じて、北海道出身の学生24名が企業や事業への理解を深めました。", closing: "", note: "",
  },
];
export const advisors = [
  {
    name: "戸田 裕昭",
    roles: [
      "株式会社WE 代表取締役",
      "開志専門職大学　准教授",
      "総務省地域力創造アドバイザー",
      "一般財団法人地域活性化センターフェロー",
    ],
    message: [
      "住んでいた地域を進学や就職などで出ていってしまうことは一定避けられません。しかし、だからと言ってもう地元の人じゃ無いかと言ったらそうではありません。ここにいるメンバーは北海道を離れても北海道を愛し、行動をしています。思うだけは誰でもできる中でこのように行動をすることは素晴らしいと思います。",
      "この取り組みが全国の地域の皆さんにとっても参考事例になるよう仲間として応援しています。",
    ],
    photo: { src: "/images/advisors/toda.jpg", width: 960, height: 1200, alt: "顧問の戸田裕昭", position: "50% 50%" },
  },
];
export const directors = {
  messageHeading: "協会設立に込めた思い", historyHeading: "これまでの取り組み（一部）",
  representative: {
    name: "椎原 心音", shortRole: "代表理事", role: "代表理事／上智大学／北海道出身", catch: "首都圏で得た経験を、北海道の次の挑戦へ",
    photo: { src: "/images/members/shiihara.jpg", width: 973, height: 1459, alt: "代表理事の椎原心音", position: "50% 32%" },
    paragraphs: [
      [{ text: "大学進学を機に上京しましたが、東京で暮らすようになってからも、心にはずっと北海道があります。上京するとき、北海道を離れた自分に、ふるさととどんな関わり方ができるのかを考えるようになりました。", bold: false }],
      [{ text: "東京で出会う人や、ここで得る経験を北海道につなげることができれば、離れて暮らしながらでも、ふるさとのためにできることはある。その思いから、首都圏からの地方創生に取り組んできました。", bold: false }],
      [{ text: "北海道を思う若者と、地域で挑戦を続ける方々が出会うことで、一緒にできることが生まれると実感しました。同時に、そこで生まれたつながりを次の取り組みへと育てていくには、活動を続けられる土台が必要だと感じました。", bold: false }],
      [{ text: "そうして設立したのが、北海道未来創生協会です。北海道を離れた若者も、道内で暮らす若者も、自分の暮らす場所から北海道の未来に関われるように。そして、若者と地域の企業や自治体、教育機関との出会いが、次の挑戦につながるように。私自身が上京したときに探していた、", bold: false }, { text: "離れていても、北海道のために行動し続けられる仕組み", bold: true }, { text: "を、次の世代も使える形に育てていきたいと思っています。", bold: false }],
    ],
    history: ["全道各地の自治体と連携した地域課題解決プロジェクト", "東京・錦糸町マルイでの、北海道ふるさと納税返礼品の期間限定販売", "富良野市後援、高校生対象アントレプレナーシップ教育", "ANAあきんど等との連携、北海道の地域資源をテーマにしたワークショップ・商品開発"],
    closing: "首都圏の大学や学生が持つ知見・人材・ネットワークを北海道に還元し、道内の皆さまと一緒に、地域の挑戦を支え続ける仕組みをつくります。",
  },
  others: [
    { name: "芳賀 翔大", role: "理事／立教大学／北海道出身", photo: { src: "/images/members/haga.jpg", width: 815, height: 1162, alt: "理事の芳賀翔大", position: "47% 37%" }, message: "北海道富良野市出身で、大学進学を機に上京しました。東京で起業し会社を経営する中で培った事業づくりや組織運営の経験を生かし、北海道未来創生協会の活動を広げ継続していくための基盤づくりに貢献したいと考えています。首都圏で得た学びやご縁を北海道につなぎ、協会の成長を支えながら、育ててくれた地元への恩返しを一つずつ形にしていきたいと思います。" },
    { name: "山城 叶愛", role: "理事／立教大学／北海道出身", photo: { src: "/images/members/yamashiro.jpg", width: 655, height: 1008, alt: "理事の山城叶愛", position: "24% 40%" }, message: "北海道を離れ、東京で暮らすようになり、地元の自然や食、人の温かさに改めて気づきました。その気づきから「北海道に恩返しがしたい」と思い、現在は北海道タレントとして自分らしい発信を通じて、まだ広く知られていない北海道の魅力を届けています。北海道未来創生協会では、私自身の活動を生かしながら、地元を想う人が、暮らす場所にかかわらず自分にできる形で北海道に関われる機会を増やしていきたいと思います。" },
  ],
};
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
    { label: "企業", text: "会員制度、協賛、学校での講演や学生との交流について" },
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
  openGraphImage: "/opengraph-image.png",
  openGraphBase: { type: "website" as const, locale: "ja_JP", siteName: SITE_NAME },
  description:
    "北海道への想いが集い、新たな可能性が動き出す。高校生・大学生、企業、自治体、教育機関とともに北海道の未来をつくる、一般社団法人北海道未来創生協会の公式サイトです。",
  pages: {
    home: { title: SITE_NAME, description: home.lead },
    about: { title: headings.about.title, description: intro[0] },
    business: {
      title: headings.business.title,
      description:
        "富良野市での探究学習支援の実績や、道内の高校・大学への講師派遣、首都圏の北海道出身学生との交流をご紹介します。",
    },
    contact: { title: headings.contact.title, description: contact.lead },
    privacy: { title: headings.privacy.title, description: privacy.lead },
  },
  titleTemplate: `%s｜${SITE_NAME}`,
};

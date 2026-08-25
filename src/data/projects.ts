export type FeaturedProject = {
  slug: string;
  name: string;
  niche: string;
  city?: string;
  type: string;
  image: string;
  imageAlt: string;
  layout: "full" | "split" | "bleed";
  url: string;
};

export type MinorProject = {
  slug: string;
  name: string;
  niche: string;
  image?: string;
  imageAlt?: string;
  tone: "light" | "dark";
  url: string;
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "hpd-studio",
    name: "HPD Studio",
    niche: "Детейлинг",
    city: "Воронеж",
    type: "Сайт-визитка",
    image: "/portfolio/hpd-studio/hero.jpg",
    imageAlt: "HPD Studio — детейлинг автомобилей в Воронеже",
    layout: "full",
    url: "https://muhammadsmsh89-stack.github.io/zvezda-avto/hpd-studio/",
  },
  {
    slug: "beautyway-clinic",
    name: "Beautyway Clinic",
    niche: "Медицинская косметология",
    city: "Москва",
    type: "Сайт клиники",
    image: "/portfolio/beautyway-clinic/procedure.webp",
    imageAlt: "Beautyway Clinic — эстетическая медицина в Москве",
    layout: "split",
    url: "https://muhammadsmsh89-stack.github.io/zvezda-avto/beautyway-clinic/",
  },
  {
    slug: "wrapmenow",
    name: "WrapMeNow",
    niche: "Автомобильный стайлинг",
    city: "Москва",
    type: "Сайт студии",
    image: "/portfolio/wrapmenow/range-rover-1.webp",
    imageAlt: "WrapMeNow — оклейка автомобилей в Москве",
    layout: "bleed",
    url: "https://muhammadsmsh89-stack.github.io/zvezda-avto/wrapmenow/",
  },
  {
    slug: "modnoe-mesto",
    name: "MODNOE MESTO",
    niche: "Детейлинг-центр",
    city: "Москва",
    type: "Сайт студии",
    image: "/portfolio/modnoe-mesto/hero-bmw7.webp",
    imageAlt: "MODNOE MESTO — детейлинг-центр в Москве",
    layout: "split",
    url: "https://muhammadsmsh89-stack.github.io/zvezda-avto/modnoe-mesto/",
  },
  {
    slug: "etel-clinic",
    name: "Etel",
    niche: "Сеть клиник косметологии",
    city: "Брянск",
    type: "Сайт сети клиник",
    image: "/portfolio/etel-clinic/reception.webp",
    imageAlt: "Этель — центр красоты и медицинской косметологии в Брянске",
    layout: "full",
    url: "https://muhammadsmsh89-stack.github.io/zvezda-avto/etel-clinic/",
  },
];

export const minorProjects: MinorProject[] = [
  {
    slug: "inunica-clinic",
    name: "Inunica Clinic",
    niche: "Клиника косметологии · Белгород",
    image: "/portfolio/inunica-clinic/kit.webp",
    imageAlt: "Inunica Clinic — брендинг клиники косметологии",
    tone: "light",
    url: "https://muhammadsmsh89-stack.github.io/zvezda-avto/inunica-clinic/",
  },
  {
    slug: "dnk-tsveta",
    name: "DNK Цвета",
    niche: "Салоны красоты · Москва",
    image: "/portfolio/dnk-tsveta/hero-color.jpg",
    imageAlt: "DNK Цвета — салоны красоты в Москве",
    tone: "dark",
    url: "https://muhammadsmsh89-stack.github.io/zvezda-avto/dnk-tsveta/",
  },
  {
    slug: "liberty-technology",
    name: "Liberty Technology",
    niche: "Детейлинг и восстановление · Махачкала",
    tone: "dark",
    url: "https://muhammadsmsh89-stack.github.io/zvezda-avto/liberty-technology/",
  },
  {
    slug: "altair-furniture",
    name: "Altair Furniture",
    niche: "Мебель на заказ · Махачкала",
    tone: "light",
    url: "https://muhammadsmsh89-stack.github.io/zvezda-avto/altair-furniture/",
  },
  {
    slug: "studio-celebrity",
    name: "Studio Celebrity",
    niche: "Салон красоты · Ярославль",
    tone: "light",
    url: "https://muhammadsmsh89-stack.github.io/zvezda-avto/studio-celebrity/",
  },
  {
    slug: "lovtseva-beauty",
    name: "Lovtseva Beauty",
    niche: "Центр красоты · Рязань",
    tone: "dark",
    url: "https://muhammadsmsh89-stack.github.io/zvezda-avto/lovtseva-beauty/",
  },
];

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdCode from "@/components/ad-code";
import PriceList from "@/components/price-list";
import {
  categories,
  categoryBySlug,
  checksDate,
  formatArabicDate,
} from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) return {};
  return {
    title: category.title,
    description: `${category.title}: ${category.models.length} موديل مع السعة والسعر في المتاجر المصرية. آخر فحص ${formatArabicDate(
      checksDate,
    )}.`,
    alternates: { canonical: `/appliances/${category.slug}/` },
    openGraph: {
      title: category.title,
      description: `أسعار ${category.name} في مصر مع السعة وتاريخ الفحص.`,
      url: `/appliances/${category.slug}/`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) notFound();

  const related = categories.filter((c) => c.slug !== category.slug).slice(0, 4);

  return (
    <>
      <nav className="crumbs" aria-label="مسار">
        <Link href="/">الرئيسية</Link> /{" "}
        <Link href="/appliances/">أجهزة منزلية</Link> / {category.name}
      </nav>

      <h1>{category.title}</h1>
      <p className="lead">{category.intro}</p>

      <AdCode slot={`category-${category.slug}`} />

      <p className="muted">تاريخ فحص الأسعار: {formatArabicDate(checksDate)}</p>

      {category.models.map((model) => (
        <div className="card" key={`${category.slug}-${model.name}`}>
          <h2 style={{ marginTop: 0, fontSize: 18 }}>{model.name}</h2>
          <p className="muted">
            السعة: <strong>{model.capacity}</strong>
          </p>
          <PriceList offers={model.offers} />
          <p>{model.note}</p>
        </div>
      ))}

      <h2>قبل ما تشتري</h2>
      <p>{category.buying}</p>

      <h2>صفحات ذات صلة</h2>
      <div className="grid two">
        {related.map((item) => (
          <Link
            key={item.slug}
            href={`/appliances/${item.slug}/`}
            className="tile"
          >
            <span className="name">{item.name}</span>
            <span className="muted">{item.models.length} موديل</span>
          </Link>
        ))}
      </div>
      <p>
        <Link href="/guides/how-to-choose-washing-machine/">كيف تختار غسالة</Link>{" "}
        · <Link href="/guides/ac-by-room-size/">اختيار التكييف حسب المساحة</Link> ·{" "}
        <Link href="/guides/warranty-egypt/">الضمان في مصر</Link> ·{" "}
        <Link href="/guides/interest-free-installments/">التقسيط بدون فوائد</Link>
      </p>
      <p className="muted">
        كل الأسعار بالجنيه المصري ومأخوذة من صفحة المنتج في المتجر المذكور. قد
        يختلف السعر أو تتوفر عروض أخرى وقت الزيارة.
      </p>
    </>
  );
}

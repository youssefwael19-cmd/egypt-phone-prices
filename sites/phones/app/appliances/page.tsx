import type { Metadata } from "next";
import Link from "next/link";
import AdCode from "@/components/ad-code";
import { categories, checksDate, formatArabicDate, formatPrice, lowestPrice } from "@/lib/data";

export const metadata: Metadata = {
  title: "أسعار الأجهزة المنزلية في مصر",
  description:
    "أسعار الغسالات والثلاجات والتكييفات والتلفزيونات والميكروويف والأفران والسخانات في مصر، مع السعة والسعر.",
  alternates: { canonical: "/appliances/" },
};

export default function AppliancesPage() {
  return (
    <>
      <nav className="crumbs" aria-label="مسار">
        <Link href="/">الرئيسية</Link> / أجهزة منزلية
      </nav>
      <h1>أسعار الأجهزة المنزلية في مصر</h1>
      <p className="lead">
        {categories.length} صفحات، كل صفحة فيها أشهر الموديلات مع السعة والسعر في
        المتاجر المصرية. آخر فحص: {formatArabicDate(checksDate)}.
      </p>

      <AdCode slot="appliances" />

      <div className="grid two">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/appliances/${category.slug}/`}
            className="tile"
          >
            <span className="name">{category.name}</span>
            <span className="price">
              من {formatPrice(Math.min(...category.models.map((m) => lowestPrice(m.offers))))}
            </span>
            <span className="muted"> · {category.models.length} موديل</span>
          </Link>
        ))}
      </div>

      <h2>نصيحة سريعة</h2>
      <p>
        السعة المناسبة أهم من الماركة. الغسالة 8 كيلو تكفي أسرة من 4 أفراد،
        والثلاجة 350 لتر تكفي نفس الأسرة. التكييف 1.5 حصان لغرفة 16 متر. تفاصيل
        أكثر في <Link href="/guides/how-to-choose-washing-machine/">كيف تختار غسالة</Link>{" "}
        و<Link href="/guides/ac-by-room-size/">كيف تختار تكييف حسب مساحة الغرفة</Link>.
      </p>
    </>
  );
}

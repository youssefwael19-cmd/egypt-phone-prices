import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdCode from "@/components/ad-code";
import PriceList from "@/components/price-list";
import {
  checksDate,
  formatArabicDate,
  formatPrice,
  lowestPrice,
  phoneBySlug,
  phones,
} from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return phones.map((phone) => ({ slug: phone.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const phone = phoneBySlug(slug);
  if (!phone) return {};
  const price = formatPrice(lowestPrice(phone.offers));
  return {
    title: `سعر ${phone.name} في مصر`,
    description: `سعر ${phone.name} ${phone.variant} في مصر ${price}، مع السعر في ${phone.offers
      .map((o) => o.shop)
      .join(" و ")}، والمواصفات ونصيحة الشراء. آخر فحص ${formatArabicDate(
      checksDate,
    )}.`,
    alternates: { canonical: `/mobiles/${phone.slug}/` },
    openGraph: {
      title: `سعر ${phone.name} في مصر`,
      description: `السعر والمواصفات ونصيحة الشراء لـ ${phone.name}.`,
      url: `/mobiles/${phone.slug}/`,
    },
  };
}

export default async function PhonePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const phone = phoneBySlug(slug);
  if (!phone) notFound();

  const related = phones.filter((p) => p.slug !== phone.slug).slice(0, 3);

  return (
    <>
      <nav className="crumbs" aria-label="مسار">
        <Link href="/">الرئيسية</Link> / <Link href="/mobiles/">موبايلات</Link> /{" "}
        {phone.name}
      </nav>

      <h1>سعر {phone.name} في مصر</h1>
      <p className="lead">{phone.intro}</p>

      <AdCode slot={`phone-${phone.slug}`} />

      <div className="card">
        <h2>السعر في المتاجر المصرية</h2>
        <p className="muted">
          الموديل: {phone.nameFull} — {phone.variant} · تاريخ الفحص:{" "}
          {formatArabicDate(checksDate)}
        </p>
        <PriceList offers={phone.offers} />
        <p className="muted">
          السعر المعروض قد يتغير في أي وقت. اضغط على اسم المتجر للوصول لصفحة
          المنتج.
        </p>
      </div>

      <h2>المواصفات الأساسية</h2>
      <table>
        <tbody>
          {phone.specs.map(([key, value]) => (
            <tr key={key}>
              <th scope="row">{key}</th>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted">
        المواصفات حسب إعلان الشركة. قد تختلف بعض التفاصيل بين النسخ (الشرق
        الأوسط / الدولية).
      </p>

      <h2>هل يستحق؟</h2>
      <div className="verdict">
        <p>{phone.verdict}</p>
      </div>

      <h2>صفحات ذات صلة</h2>
      <div className="grid three">
        {related.map((item) => (
          <Link key={item.slug} href={`/mobiles/${item.slug}/`} className="tile">
            <span className="name">{item.name}</span>
            <span className="price">
              من {formatPrice(lowestPrice(item.offers))}
            </span>
          </Link>
        ))}
      </div>
      <p>
        <Link href="/guides/best-time-to-buy-phone-egypt/">
          أفضل وقت لشراء موبايل في مصر
        </Link>{" "}
        · <Link href="/guides/used-phone-price/">سعر هاتفك المستعمل</Link> ·{" "}
        <Link href="/guides/interest-free-installments/">التقسيط بدون فوائد</Link>
      </p>
      <p className="muted">
        كل الأسعار بالجنيه المصري ومأخوذة من صفحات المنتجات في المتاجر المذكورة
        يوم {formatArabicDate(checksDate)}.
      </p>
    </>
  );
}

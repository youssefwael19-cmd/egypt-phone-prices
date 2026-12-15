import type { Metadata } from "next";
import Link from "next/link";
import AdCode from "@/components/ad-code";
import { checksDate, formatArabicDate, formatPrice, lowestPrice, phones } from "@/lib/data";

export const metadata: Metadata = {
  title: "أسعار الموبايلات في مصر",
  description:
    "قائمة أسعار أشهر الموبايلات في مصر: آيفون، سامسونج، شاومي، أوبو، ريلمي، انفينيكس، مع السعة والسعر في المتاجر.",
  alternates: { canonical: "/mobiles/" },
};

export default function MobilesPage() {
  return (
    <>
      <nav className="crumbs" aria-label="مسار">
        <Link href="/">الرئيسية</Link> / موبايلات
      </nav>
      <h1>أسعار الموبايلات في مصر</h1>
      <p className="lead">
        {phones.length} موديل من أكثر الموبايلات بحثاً في مصر. كل صفحة فيها السعر
        في متجرين مصريين، والمواصفات، ونصيحة شراء قصيرة. آخر فحص:{" "}
        {formatArabicDate(checksDate)}.
      </p>

      <AdCode slot="mobiles" />

      <div className="grid two">
        {phones.map((phone) => (
          <Link key={phone.slug} href={`/mobiles/${phone.slug}/`} className="tile">
            <span className="name">{phone.name}</span>
            <span className="price">من {formatPrice(lowestPrice(phone.offers))}</span>
            <span className="muted">
              {" "}
              · {phone.variant} · {phone.brand}
            </span>
          </Link>
        ))}
      </div>

      <h2>قبل ما تشتري موبايل</h2>
      <p>
        راجع السعر في أكتر من متجر، وتأكد من نوع النسخة (نسخة الشرق الأوسط أو
        دولية) لأن الضمان بيختلف. اقرأ{" "}
        <Link href="/guides/best-time-to-buy-phone-egypt/">
          أفضل وقت لشراء موبايل في مصر
        </Link>{" "}
        و<Link href="/guides/warranty-egypt/">الضمان في مصر</Link> قبل الشراء.
      </p>
    </>
  );
}

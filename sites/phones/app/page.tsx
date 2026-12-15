import type { Metadata } from "next";
import Link from "next/link";
import AdCode from "@/components/ad-code";
import PriceList from "@/components/price-list";
import { categories, checksDate, formatArabicDate, formatPrice, lowestPrice, phones } from "@/lib/data";
import { guides } from "@/data/guides";

export const metadata: Metadata = {
  title: "أسعار الموبايلات والأجهزة المنزلية في مصر اليوم",
  description:
    "أسعار أشهر الموبايلات والغسالات والثلاجات والتكييفات في مصر، من Jumia و Noon، مع تاريخ فحص كل سعر. محدثة اليوم.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <h1>أسعار الموبايلات والأجهزة المنزلية في مصر</h1>
      <p className="lead">
        نتابع أسعار أشهر الموبايلات والأجهزة المنزلية في المتاجر المصرية، ونكتب
        السعر مع اسم المتجر وتاريخ الفحص. لا نضع سعراً بدون مصدر. آخر فحص شامل:{" "}
        <strong>{formatArabicDate(checksDate)}</strong>.
      </p>

      <AdCode slot="home" />

      <h2>أكثر الموبايلات بحثاً اليوم</h2>
      <div className="grid two">
        {phones.slice(0, 6).map((phone) => (
          <Link key={phone.slug} href={`/mobiles/${phone.slug}/`} className="tile">
            <span className="name">{phone.name}</span>
            <span className="price">
              من {formatPrice(lowestPrice(phone.offers))}
            </span>
            <span className="muted"> · {phone.variant}</span>
          </Link>
        ))}
      </div>
      <p>
        <Link href="/mobiles/">كل الموبايلات والأسعار ←</Link>
      </p>

      <h2>أسعار الأجهزة المنزلية</h2>
      <div className="grid three">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/appliances/${category.slug}/`}
            className="tile"
          >
            <span className="name">{category.name}</span>
            <span className="muted">{category.models.length} موديل بأسعار</span>
          </Link>
        ))}
      </div>

      <h2>مثال على الأسعار اليوم</h2>
      <div className="card">
        <h3>سعر آيفون 16 في مصر</h3>
        <PriceList offers={phones[2].offers} />
        <p className="muted">
          السعر للموديل والسعة المكتوبة فقط.{" "}
          <Link href="/mobiles/iphone-16/">تفاصيل آيفون 16 والمواصفات ←</Link>
        </p>
      </div>

      <h2>أدلة الشراء</h2>
      <div className="grid two">
        {guides.map((guide) => (
          <Link key={guide.slug} href={`/guides/${guide.slug}/`} className="tile">
            <span className="name">{guide.title}</span>
            <span className="muted">{guide.description.slice(0, 72)}…</span>
          </Link>
        ))}
      </div>

      <h2>كيف نعمل</h2>
      <p>
        نفتح صفحة المنتج على المتجر المصري ونقرأ السعر المعروض، ثم نسجّل اسم
        المتجر والسعة وتاريخ الفحص. لو تعذر قراءة السعر، يبقى آخر سعر معروف مع
        تنبيه «السعر قديم — تحقق من المتجر». لا نقدّر سعراً ولا ننشر سعراً بلا
        مصدر.
      </p>
      <p>
        <Link href="/about/">عن الموقع وطريقة العمل</Link>
      </p>
    </>
  );
}

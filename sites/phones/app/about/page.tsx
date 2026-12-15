import type { Metadata } from "next";
import Link from "next/link";
import AdCode from "@/components/ad-code";
import { checksDate, formatArabicDate, meta } from "@/lib/data";
import { CONTACT_EMAIL, OWNER } from "@/lib/site";

export const metadata: Metadata = {
  title: "عن الموقع",
  description:
    "من نحن وكيف نجمع أسعار الموبايلات والأجهزة المنزلية في مصر، ومصادر الأسعار، وطريقة الإبلاغ عن سعر غلط.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <nav className="crumbs" aria-label="مسار">
        <Link href="/">الرئيسية</Link> / عن الموقع
      </nav>
      <h1>عن الموقع</h1>
      <p className="lead">
        موقع مستقل يتابع أسعار الموبايلات والأجهزة المنزلية في مصر. يديره{" "}
        {OWNER}. للتواصل: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <AdCode slot="about" />

      <h2>من أين تأتي الأسعار</h2>
      <p>
        نقرأ السعر من صفحة المنتج على المتاجر المصرية: {meta.shops.join("، ")}.
        ننشر اسم المتجر والسعة وتاريخ الفحص مع كل سعر. آخر فحص شامل:{" "}
        {formatArabicDate(checksDate)}.
      </p>

      <h2>ماذا نفعل إذا لم نقرأ السعر</h2>
      <p>
        نحتفظ بآخر سعر معروف مع تاريخه، ونظهر تنبيه «السعر قديم — تحقق من
        المتجر». لا نضع سعراً تقديرياً، ولا ننشر موديلاً بدون سعر حقيقي.
      </p>

      <h2>الاستقلالية</h2>
      <p>
        الموقع غير تابع لأي متجر أو شركة. لا نبيع أجهزة ولا ننفذ طلبات شراء، ولا
        نطلب بيانات دفع من الزائر. الروابط تؤدي إلى صفحة المنتج في المتجر
        نفسه.
      </p>

      <h2>وجدت سعراً غير صحيح؟</h2>
      <p>
        اكتب لنا على <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> مع
        رابط الصفحة والمتجر، وسنراجع السعر ونصححه.
      </p>

      <h2>ابدأ من هنا</h2>
      <p>
        <Link href="/mobiles/">أسعار الموبايلات</Link> ·{" "}
        <Link href="/appliances/">أسعار الأجهزة المنزلية</Link> ·{" "}
        <Link href="/guides/">أدلة الشراء</Link>
      </p>
    </>
  );
}

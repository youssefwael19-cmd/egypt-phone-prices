import type { Metadata } from "next";
import Link from "next/link";
import AdCode from "@/components/ad-code";
import { guides } from "@/data/guides";

export const metadata: Metadata = {
  title: "أدلة شراء الموبايلات والأجهزة في مصر",
  description:
    "أدلة عربية بسيطة: اختيار الغسالة، اختيار التكييف حسب مساحة الغرفة، أفضل وقت لشراء موبايل، سعر المستعمل، الضمان، والتقسيط.",
  alternates: { canonical: "/guides/" },
};

export default function GuidesPage() {
  return (
    <>
      <nav className="crumbs" aria-label="مسار">
        <Link href="/">الرئيسية</Link> / أدلة الشراء
      </nav>
      <h1>أدلة الشراء</h1>
      <p className="lead">
        ستة أدلة قصيرة بلغة بسيطة تساعدك تختار وتشتري من غير ما تدفع زيادة.
      </p>

      <AdCode slot="guides" />

      <div className="grid two">
        {guides.map((guide) => (
          <Link key={guide.slug} href={`/guides/${guide.slug}/`} className="tile">
            <span className="name">{guide.title}</span>
            <span className="muted">{guide.description}</span>
          </Link>
        ))}
      </div>
    </>
  );
}

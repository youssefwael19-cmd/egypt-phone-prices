import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdCode from "@/components/ad-code";
import { guideBySlug, guides } from "@/data/guides";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}/` },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url: `/guides/${guide.slug}/`,
      type: "article",
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = guideBySlug(slug);
  if (!guide) notFound();

  const others = guides.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <>
      <nav className="crumbs" aria-label="مسار">
        <Link href="/">الرئيسية</Link> / <Link href="/guides/">أدلة الشراء</Link> /{" "}
        {guide.title}
      </nav>

      <article>
        <h1>{guide.title}</h1>
        <p className="lead">{guide.intro}</p>

        <AdCode slot={`guide-${guide.slug}`} />

        {guide.sections.map((section) => (
          <section key={section.h}>
            <h2>{section.h}</h2>
            {section.p.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </section>
        ))}
      </article>

      <h2>اقرأ أيضاً</h2>
      <div className="grid three">
        {others.map((item) => (
          <Link key={item.slug} href={`/guides/${item.slug}/`} className="tile">
            <span className="name">{item.title}</span>
          </Link>
        ))}
      </div>
      <p>
        <Link href="/mobiles/">أسعار الموبايلات</Link> ·{" "}
        <Link href="/appliances/">أسعار الأجهزة المنزلية</Link>
      </p>
    </>
  );
}

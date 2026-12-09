import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { InnerPageLayout } from "@/components/layout/inner-page-layout";
import { CST_GALLERY } from "@/data/cst-department";

export const metadata: Metadata = {
  title: "Department Gallery | Computer & Software Technology",
  description:
    "Explore laboratories, academic facilities and department activities for Computer and Software Technology at the University of Swat.",
};

export default function ComputerSoftwareGalleryPage() {
  return (
    <InnerPageLayout>
      <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <Link
          href="/department/computer-software-technology"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to department
        </Link>

        <div className="mt-6 max-w-3xl">
          <p className="eyebrow text-brand">Computer &amp; Software Technology</p>
          <h1 className="text-h1 mt-3 font-semibold text-charcoal">Department gallery</h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Laboratories, academic facilities and departmental moments from the University of Swat.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CST_GALLERY.map((image, index) => (
            <figure
              key={image.image}
              className="group overflow-hidden rounded-lg border border-line bg-surface shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-lift"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                <Image
                  src={image.image}
                  alt={image.caption}
                  fill
                  priority={index < 3}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="flex items-start justify-between gap-3 p-4">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                    Department photo
                  </span>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-charcoal">
                    {image.caption}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-1 h-4 w-4 shrink-0 text-brand"
                />
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </InnerPageLayout>
  );
}

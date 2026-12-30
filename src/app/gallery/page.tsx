import type { Metadata } from "next";
import { GalleryExplorer } from "@/components/GalleryExplorer";

export const metadata: Metadata = {
  title: "Campus Photo Gallery",
  description:
    "Authentic campus, event, and student club photography across Bengaluru, Noida, Pune, and Lucknow.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <header className="max-w-3xl">
        <h1 className="font-[family-name:var(--font-jakarta)] text-[28px] font-bold leading-tight text-[var(--campus-dark)] sm:text-[40px]">
          Campus Life &amp; Event Gallery
        </h1>
        <p className="mt-2 text-[15px] text-[var(--campus-text-muted)]">
          Filter authentic student-captured moments by campus, event, or year.
          Use keyboard Escape and Left/Right arrows inside the lightbox.
        </p>
      </header>
      <div className="mt-7">
        <GalleryExplorer />
      </div>
    </div>
  );
}

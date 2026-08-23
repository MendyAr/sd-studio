import { Wrap } from "@/components/wrap";
import { GALLERY_ITEMS } from "@/data/gallery";
import { GalleryInteractive } from "@/components/gallery-interactive";

export function GallerySection() {
  return (
    <section id="works" className="py-16 sm:py-[90px]">
      <Wrap>
        <GalleryInteractive
          items={GALLERY_ITEMS}
          heading={
            <div>
              <div className="mb-3.5 font-mono text-xs tracking-[0.16em] text-muted uppercase">
                גלריה
              </div>
              <h2 className="font-serif text-[30px] leading-[1.1] font-medium tracking-tight sm:text-[46px]">
                עבודות נבחרות
              </h2>
            </div>
          }
        />
      </Wrap>
    </section>
  );
}

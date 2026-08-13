import { GalleryClient } from './GalleryClient';
import { Breadcrumb } from '@/components/shared/Breadcrumb';
import {
  GALLERY_IMAGES,
  GALLERY_CATEGORIES,
  type GalleryCategory,
} from '@/lib/gallery';
import { SEO } from '@/lib/seo';

export const metadata = SEO.gallery;

type FilterCategory = GalleryCategory | 'All';

export default function GalleryPage() {
  const categories: FilterCategory[] = ['All', ...GALLERY_CATEGORIES];

  return (
    <>
      <section className="bg-gray-50">
        <div className="container-app py-8 lg:py-12">
          <Breadcrumb items={[{ label: 'Gallery' }]} />
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-medium uppercase tracking-widest text-red-600 mb-2">
              Gallery
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3">
              Warehouse &amp; Product Gallery
            </h1>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg">
              Real photos from our Pune warehouse, delivery fleet and
              on-site installations. See exactly what you rent before you
              book.
            </p>
          </div>
        </div>
      </section>

      <section className="container-app py-8 lg:py-16">
        <GalleryClient images={GALLERY_IMAGES} categories={categories} />
      </section>
    </>
  );
}

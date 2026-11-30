export const PRODUCT_IMAGE_PLACEHOLDER = "/placeholder.svg?height=400&width=400";

/**
 * Photos the product page shows for the chosen variation.
 * - The variation has its own photos: those first, then the general (unlinked) photos.
 * - It has none: the general photos; if every photo belongs to some variation, all of them.
 * - `null` means the API sent no per-variation data (older backend): the whole gallery.
 */
export function getGalleryImages({
  allImages,
  generalImages,
  variationImages,
}: {
  allImages: string[];
  generalImages: string[] | null;
  variationImages: string[] | null;
}): string[] {
  let gallery: string[];
  if (variationImages && variationImages.length > 0) {
    gallery = [...variationImages, ...(generalImages ?? [])];
  } else if (generalImages && generalImages.length > 0) {
    gallery = generalImages;
  } else {
    gallery = allImages;
  }
  const unique = Array.from(new Set(gallery.filter(Boolean)));
  return unique.length > 0 ? unique : [PRODUCT_IMAGE_PLACEHOLDER];
}

/** Reads an API list of image URLs; `null` when the field is missing. */
export function parseImageList(value: unknown, resolve: (url: string) => string): string[] | null {
  if (!Array.isArray(value)) return null;
  return value.map((image) => resolve(String(image))).filter(Boolean);
}

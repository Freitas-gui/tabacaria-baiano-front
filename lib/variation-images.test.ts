import { test } from "node:test";
import assert from "node:assert/strict";
import { getGalleryImages } from "@/lib/variation-images";

const all = ["general.jpg", "blue-1.jpg", "blue-2.jpg", "red-1.jpg"];

test("a variation with photos shows its photos first, then the general ones", () => {
  assert.deepEqual(
    getGalleryImages({ allImages: all, generalImages: ["general.jpg"], variationImages: ["blue-1.jpg", "blue-2.jpg"] }),
    ["blue-1.jpg", "blue-2.jpg", "general.jpg"],
  );
});

test("photos of other variations are left out", () => {
  const gallery = getGalleryImages({ allImages: all, generalImages: ["general.jpg"], variationImages: ["red-1.jpg"] });
  assert.ok(!gallery.includes("blue-1.jpg"));
});

test("a variation without photos falls back to the general photos", () => {
  assert.deepEqual(
    getGalleryImages({ allImages: all, generalImages: ["general.jpg"], variationImages: [] }),
    ["general.jpg"],
  );
});

test("when every photo belongs to some variation, the fallback is the whole gallery", () => {
  assert.deepEqual(
    getGalleryImages({ allImages: ["blue-1.jpg", "red-1.jpg"], generalImages: [], variationImages: [] }),
    ["blue-1.jpg", "red-1.jpg"],
  );
});

test("an API without per-variation data keeps the whole gallery", () => {
  assert.deepEqual(getGalleryImages({ allImages: all, generalImages: null, variationImages: null }), all);
});

test("a product without photos shows the placeholder", () => {
  assert.deepEqual(getGalleryImages({ allImages: [], generalImages: [], variationImages: [] }), [
    "/placeholder.svg?height=400&width=400",
  ]);
});

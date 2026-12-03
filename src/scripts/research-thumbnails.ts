/** Keep thumbnails out of the initial page/background resource load. */
const enableThumbnails = () => {
  // Leave a paint opportunity after load before exposing image URLs to the
  // browser. Native lazy loading then fetches only images near the viewport.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.querySelectorAll<HTMLImageElement>("img[data-research-thumbnail]").forEach((image) => {
        const source = image.dataset.researchThumbnail;
        if (source) image.src = source;
      });
    });
  });
};

if (document.readyState === "complete") {
  enableThumbnails();
} else {
  window.addEventListener("load", enableThumbnails, { once: true });
}

---
slug: cuda-vision
lang: en
---

## Overview

Built for **CS207: Image Data Science**, a **CUDA-accelerated Python library**
for image processing and computer vision. The goal was to learn GPU
programming hands-on by implementing a set of canonical operators end to
end, and to explore how **PyTorch + CUDA + C++** can be stitched together
for fast research prototyping.

## Implemented operators

- **Convolution** (2D image filters).
- **Geometric transformations** (affine transforms, non-linear warps,
  resampling).
- **Dithering** (ordered and error-diffusion).
- **Morphological operations** (erosion, dilation, opening, closing).
- **Texture segmentation** (simple feature-driven pipelines).

## Method

- **Hybrid pipeline.** The CUDA operators are wrapped as PyTorch extensions
  callable straight from Python, so no GPU↔CPU copy is needed.
- **Performance tuning.** Shared memory and similar techniques raise cache
  hit rates and cut memory traffic.

## Results

- Learned how to tune operators for high-throughput GPU performance.
- Solid foundation for follow-up work that mixes deep learning with
  classical CV on the GPU.

## Visual examples

![Grayscale building input alongside four binary edge-map outputs](./assets/figure1.png "Figure 1. Building Edge Maps")

*Building-image processing: the grayscale input and four binary edge-map outputs.*

![Four binary shapes becoming progressively thinner across four panels](./assets/figure2.png "Figure 2. Morphological Thinning")

*Morphological thinning on binary shapes.*

![Binary circuit-board traces alongside three thinned representations](./assets/figure3.png "Figure 3. Circuit-board Thinning")

*Thinning examples on circuit-board traces.*

![Grayscale portrait alongside three binary image-processing outputs](./assets/figure4.png "Figure 4. Binary Portrait Processing")

*Binary processing examples on a grayscale portrait, showing changes in retained texture and contrast.*

![Three halftone renditions of a portrait with different dot patterns](./assets/figure5.png "Figure 5. Dithering")

*Dithering examples representing grayscale tones with binary dot patterns.*

## Repository

[github.com/XDzzzzzZyq/cuda-vision](https://github.com/XDzzzzzZyq/cuda-vision)

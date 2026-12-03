---
slug: gvae-spatial-transcriptomics
lang: en
---

## Overview

High-resolution spatial transcriptomics (ST) profiles gene expression at
single-cell and subcellular resolution in native tissue context, but the counts
it returns are already corrupted. Transcripts diffuse out of their cell of
origin and are captured on neighbouring spots, and imperfect segmentation
assigns molecules across cell boundaries, so what is recorded is not a cell's
expression but a cell's expression after physical transport. The noise is not
only physical either: a high-dimensional gene panel leaves per-cell counts
sparse and zero-inflated.

PinFuse does not smooth this away, and it does not filter the contaminating
counts out. It learns the forward advection-diffusion process that produced the
corruption, recovering the expression field that was
transported through solving the inverse problem.

![PinFuse overview: sources of spatial contamination, the transport operator, and the two-stage architecture](./assets/figure1.png "Figure 1. PinFuse Overview")

*PinFuse is built around the transport that corrupts the data. A
mass-conserving advection-diffusion operator moves the true gene field to the
field actually measured, and denoising inverts that move. (a) Information mixing
from segmentation error, directional advection, and isotropic diffusion. (c)
Stage 1, PinFuse-cell, denoises cell-cell contamination; stage 2, PinFuse-spot,
reassigns extracellular molecules to their source cells. (d) A position-induced
attention layer whose weights come from the distance matrix.*

## Approach

- **Denoising as an inverse problem.** The observed counts are explained as
  expression that has moved, not as missing values to be imputed. Every count
  has to be accounted for through transport, and that requirement is what turns
  the autoencoder into a denoiser.
- **Mass conservation by construction.** With no source and no sink of genes,
  molecular movement follows the advection-diffusion equation. Under
  Lie-Trotter splitting the transport operator factorises into a directional
  advection term, kept low-rank as the outer product of source and destination
  features, and an isotropic diffusion term, a Gaussian kernel with a learned
  per-spot diffusivity.
- **Locality that scales.** Each cell is modelled on a graph of its nearest
  neighbours, and the encoder and decoder are stacks of position-induced
  transformer (PiT) blocks whose attention depends on inter-cell distance.
  Inference runs on charts of arbitrary size without a global parameter table.
- **Measurement noise.** A zero-inflated negative binomial likelihood links the
  transported field back to the observed counts, with separate latents for
  biological context and for sequencing noise.
- **Two stages.** Stage 1 (PinFuse-cell) learns the cell-level denoiser together
  with its cell-to-cell transport operator. Stage 2 (PinFuse-spot) freezes that
  model and learns a cross-resolution transport plus a per-gene leakage rate on
  a joint graph of cells and extracellular molecules, then reads the operator as
  a transportation matrix to estimate which cell each molecule came from.

## Results

- **Xenium mouse brain (imaging-based).** Cross-lineage double-positive
  co-expression falls almost threefold against raw counts, the lowest of all
  methods and less than half that of ResolVI, while marker purity is the highest
  reached without deleting transcripts. DenoIST and SPLIT match that purity only
  by discarding about a quarter of the measured transcripts.
- **Latent structure.** The latent space separates fine-grained cell types while
  keeping spatial domains together, and Leiden clusters mapped back onto tissue
  follow anatomy, including hippocampal subdomains and the layered neocortex.
- **Interpretable correction.** The inferred transport is perpendicular to
  tissue boundaries and parallel to the expression gradient, so the model shows
  the direction in which signal was displaced rather than only where it was
  wrong.
- **Visium HD human colon cancer (sequencing-based).** The same pipeline denoises
  subcellular binning, keeps tumour-microenvironment domains and local immune
  variation, and lowers cross-lineage co-expression to MECR 0.043 under both the
  regular and the Poisson-mixture metric.
- **Molecule reassignment.** Out-of-cell molecules and subcellular spots are
  returned to source cells whose lineage matches the gene's target type more
  often than a nearest-cell baseline, without losing gene mass.
- **Stability.** Performance stays flat across local-graph sizes from 2 to 120
  neighbours, which is what allows a cell-level model to be reused on joint
  cell-molecule graphs.

![PinFuse molecule reassignment for CEACAM5 and LYZ, source-cell-type assignment fractions, and comparison with the nearest-cell baseline](./assets/figure2.png "Figure 2. Extracellular Molecule Reassignment")

*Extracellular molecule reassignment. The upper panels show inferred
source cells and predicted expression for CEACAM5 and LYZ in two regions of
interest. The lower panels summarize per-gene assignment fractions by source
cell type, cell and marker-molecule counts, and differences from the nearest-cell
baseline.*

## Publication

Submitted to RECOMB 2027. Code, documentation, and reproduction configurations:
[github.com/yi-zhang-compbio-lab/PinFuse](https://github.com/yi-zhang-compbio-lab/PinFuse)

---
slug: opengl-renderer
lang: en
---

## Overview

This independent renderer began in 2022 as a way to learn graphics through
implementation. Written in C++ and OpenGL, it brings shading experiments,
scene controls, and shader editing into one interactive application.

The work covers physically based materials, environment and area lighting,
high-quality shadowing, signed distance fields, and spatio-temporal denoising.
It is the earlier OpenGL project in a continuing renderer-development effort;
[Neurus](/research/neurus/) is the separate Vulkan renderer and editor.

## Materials and lighting

Material experiments examine diffuse and specular responses under environment
lighting. The scene below combines a reflective Suzanne model, a torus, and a
sphere with an outdoor environment.

![Reflective materials in the OpenGL renderer under an outdoor environment](./assets/materials.webp "Figure 1. Reflective Materials")

Area-light experiments explore how the light's extent and placement affect
illumination and shadow softness. The supplied scene uses a tilted grid and a
torus to make those effects visible on the ground plane.

![Area-light experiment with a tilted grid and torus casting shadows onto a plane](./assets/area_light.png "Figure 2. Area Lighting")

## Interactive development

The renderer includes a GLSL editor, a viewport, a scene outliner, and
parameter controls. Shaders and scene settings can be adjusted while
inspecting the resulting image, supporting repeated experiments with
materials, lighting, and filtering.

![OpenGL renderer interface with GLSL code, a rendered scene, an outliner, and lighting controls](./assets/editor.webp "Figure 3. Renderer Editor")

## Repository

[Code](https://github.com/XDzzzzzZyq/OpengL) ·
[Docs](https://xdzzzzzzyq.github.io/OpengL/)

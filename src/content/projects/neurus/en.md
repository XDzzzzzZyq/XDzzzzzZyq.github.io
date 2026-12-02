---
slug: neurus
lang: en
---

## Overview

Neurus is a real-time renderer and editor built with C++20, Vulkan, and Qt6.
It supports a programmable rendering pipeline and experiments with lightweight
neural networks through Vulkan–PyTorch GPU memory sharing.

The project continues the graphics work begun in the
[OpenGL renderer](/research/opengl-renderer/). Across the two renderers, the
development effort spans more than 100,000 lines of C++/GLSL, study of over
30 graphics papers, and reproductions of four SIGGRAPH works.

## Rendering and editing

- **Deferred PBR.** Shadow mapping, screen-space ambient occlusion,
  image-based lighting, FXAA, and temporal accumulation form the rendering
  foundation.
- **Programmable pipeline.** Rendering stages and shader code can be changed
  during development. GPU memory sharing with PyTorch enables lightweight
  neural networks to participate in the pipeline.
- **Qt6 editor.** A dockable viewport, scene outliner, property panels,
  transform gizmos, and live GLSL editing support interactive experiments.
- **Project state.** Serialization and undo/redo make scene edits persistent
  and reversible.

![Neurus editor with a rendered viewport, node-based render graph, scene outliner, and rendering controls](./assets/editor.png)

*Editor preview: the viewport and render graph alongside scene and rendering controls.*

## Scripting and verification

Embedded Python scripting and a command-line interface provide repeatable
control over the application. This supports AI-agent-assisted development:
an agent can edit a scene, inspect the resulting state, capture a rendered
image, and verify the result through the same application interfaces.

The repository includes GPU and non-GPU tests, including reference-image
regression. Its architecture separates scene data, editing operations, UI,
and GPU rendering so each layer has a defined role.

## Source, documentation, and blog

[Source code](https://github.com/XDzZyq/Neurus) ·
[Architecture, editor, and build documentation](https://xdzzyq.github.io/Neurus/) ·
[Development blog on Zhihu (Chinese)](https://www.zhihu.com/column/c_2071656966808658530)

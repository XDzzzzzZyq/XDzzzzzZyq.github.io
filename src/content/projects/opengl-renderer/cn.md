---
slug: opengl-renderer
lang: cn
---

## 概览

这个独立渲染器项目始于 2022 年，通过亲手实现来学习图形学。它使用 C++ 与
OpenGL，将着色实验、场景控制和着色器编辑组织在同一个交互式应用中。

工作涵盖基于物理的材质、环境光与面光源、高质量阴影、符号距离场以及时空去噪。
它是持续进行的渲染器开发工作中较早的 OpenGL 项目；
[Neurus](/research/cn/neurus/) 则是独立的 Vulkan 渲染器与编辑器。

## 材质与光照

材质实验考察环境光照下的漫反射与镜面反射响应。下图将具有反射材质的 Suzanne
模型、圆环和球体放在户外环境中进行观察。

![OpenGL 渲染器中户外环境光照下的反射材质](./assets/materials.webp)

面光源实验探索光源面积与位置对照明和阴影软硬程度的影响。提供的场景使用倾斜网格
和圆环，让这些效果清楚地呈现在地面上。

![面光源实验：倾斜网格与圆环在平面上投射阴影](./assets/area_light.png)

## 交互式开发

渲染器集成 GLSL 编辑器、视口、场景列表与参数控件。观察渲染结果时可以同时调整
着色器和场景设置，支持对材质、光照与滤波进行反复实验。

![OpenGL 渲染器界面，包含 GLSL 代码、渲染视口、场景列表与光照控件](./assets/editor.webp)

## 仓库

[源代码](https://github.com/XDzzzzzZyq/OpengL) ·
[项目网站](https://xdzzzzzzyq.github.io/OpengL/)

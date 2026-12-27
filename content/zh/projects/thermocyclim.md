---
layout: layouts/project.njk
order: 2.1
translationKey: thermocyclim
category: "机械设计"
thumbnail: "assets/img/thermocyclim/vignette.jpg"
title: "Thermocyclim：不用空调也能降温"
description: "Thermocyclim，EPF 的课程项目：一个陶土间接蒸发冷却模块，加上一个连接新风系统的热管吊顶，在热浪中降温约 8 °C。"
logos:
  - src: "assets/img/logos/epf.png"
    alt: "EPF 工程师学院标志"
    url: "https://www.epf.fr/en"
hero:
  type: video
  src: /assets/video/thermocyclim/thermocyclim-animation.mp4
  poster: /assets/img/thermocyclim/vignette.jpg
  alt: "Thermocyclim 演示动画（66 秒，无声，法语字幕）：建筑立面，陶土模块剖视图（红色为室外热空气，蓝色为冷却后的室内空气），然后是热管吊顶和新风管道上的换热器"
galleryTiles: true
gallery:
  - src: "assets/img/thermocyclim/module_coupe.jpg"
    alt: "陶土模块剖视图：约五十根陶土管由黄铜圈固定在黑色石材水盘上方，红色为室外空气，蓝色为冷却后的室内空气"
  - src: "assets/img/thermocyclim/plenum.jpg"
    alt: "从上方看吊顶夹层：新风管道和换热器位于铺满铜热管的铝板上方，四周是保温箱体"
  - src: "assets/img/thermocyclim/plafond_eclate.jpg"
    alt: "吊顶爆炸视图：铝板层降到铜热管网络和新风管道下方"
  - src: "assets/img/thermocyclim/caloducs.jpg"
    alt: "折成之字形、粘贴在铝板背面的铜热管"
  - src: "assets/img/thermocyclim/echangeur_gyroide.jpg"
    alt: "金属 3D 打印的 gyroid 极小曲面结构换热器，以法兰装在吊顶夹层内的新风管道上"
  - src: "assets/img/thermocyclim/bete-a-cornes.png"
    alt: "牛角图（法语）：Thermocyclim 服务于住户，作用于公寓温度，目的是在热浪中不用空调降低客厅温度，并带来清凉感"
  - src: "assets/img/thermocyclim/pieuvre.png"
    alt: "章鱼图（法语）：Thermocyclim 位于中心，通过一个主要功能和九个约束功能，与住户、温度、空气、环境、能源、价格、安全和外观相连"
  - src: "assets/img/thermocyclim/resultats_teq.png"
    alt: "12、30、50 平方米房间在新风量 60 和 120 m³/h 下的空气平衡温度图：23.3 至 25.5 °C，无系统时为 32 °C，室外为 41 °C"
stats:
  - value: "≈ 8.5 °C"
    label: "12 平方米房间的降温幅度"
  - value: "23 至 26 °C"
    label: "室外 41 °C 时的室内温度"
  - value: "0"
    label: "压缩机与制冷剂"
  - value: "1"
    label: "唯一的外墙开孔，即原有的新风出口"
  - value: "0.5 升/小时"
    label: "模块的蒸发水量"
  - value: "66 秒"
    label: "Blender 演示动画"
stlModels:
  - src: "/assets/models/thermocyclim/module.3mf"
    label: "陶土模块，爆炸图与装配图（拖动可旋转）"
    mode: explode
    toggle: ["展开", "装配"]
    config:
      start: 1
      zUp: true
      offsets:
        reservoir: [0, 0, -170]
        eau: [0, 0, -170]
        pieds: [0, 0, -90]
        faisceau: [0, 0, 0]
        anneau: [0, -400, 0]
        helice: [0, 270, 0]
        grille: [0, 420, 0]
        capot: [0, 600, 0]
        gaines: [0, -400, 0]
        arrosage: [0, 0, 300]
        pompe: [0, 0, -170]
      colors:
        reservoir: "#2c2a2e"
        eau: "#7fb3d1"
        pieds: "#c9a24a"
        faisceau: "#b8653f"
        anneau: "#c9a24a"
        grille: "#2c2c30"
        capot: "#c9a24a"
        gaines: "#3a3a3e"
        helice: "#d8d4c8"
        arrosage: "#c07a4a"
        pompe: "#d4a94e"
      spin:
        helice: 2.5
  - src: "/assets/models/thermocyclim/plafond.3mf"
    label: "吊顶的一个单元，爆炸图与装配图（拖动可旋转）"
    mode: explode
    toggle: ["展开", "装配"]
    config:
      start: 1
      zUp: true
      offsets:
        dalles: [0, 0, -330]
        caloducs: [0, 0, -170]
        echangeur: [0, 0, 0]
        gaine: [0, 0, 0]
        isolant: [0, 0, 450]
      colors:
        dalles: "#c8ccd2"
        caloducs: "#c07a4a"
        echangeur: "#8f9094"
        gaine: "#b3b7bc"
        isolant: "#d9c27a"
  - src: "/assets/models/thermocyclim/echangeur.3mf"
    label: "斜切开的 gyroid 换热器，展示内部结构（拖动可旋转）"
    config:
      zUp: true
      clip: [1, 0.25, 0.4]
      colors:
        echangeur: "#9a9b9f"
downloads:
  - label: "项目报告，法语（PDF）"
    href: /assets/downloads/thermocyclim/compte-rendu.pdf
cta:
  label: "查看项目"
  href: /zh/projects/
---
Thermocyclim 是我们对“Madeleine”课程作业的回答，2026 年 10 月至 12 月在 EPF 由四人完成，指导老师是 Laurent Corio。它的名字由三个构想组合而成：热虹吸（thermosiphon）、循环（cycle）和被动式空调（法语 climatisation passive）。这个系统在热浪中不用空调就能为客厅降温，它把一个放在地上的陶土间接蒸发冷却模块和一个吊顶结合起来，吊顶吸收房间的热量，再交给机械新风系统（VMC）的排风带走。根据我们的热平衡计算，室外 41 °C 时，一个 12 平方米的房间可以从 32 °C 降到约 23.5 °C。

页面顶部的动画长 66 秒，镜头从建筑立面开始，进入客厅，把模块剖开展示两路气流，然后升入吊顶，直到新风管道上的换热器。

## 课程要求

Madeleine 74 岁，是一位退休的文化记者，住在巴黎一栋奥斯曼式建筑的五楼（法国称四楼），面积 70 平方米，层高 2.70 米，西立面整个下午都晒着太阳。她患有呼吸衰竭，制氧机需要全天运行，但她不愿让家变成医疗空间，也不愿因为炎热放弃招待朋友。作业的规则说起来简单，做起来却难，因为不允许安装空调。

Laurent Corio 给了我们户型图、每小时的太阳轨迹、各电器的功率以及墙体的传热系数。我们需要理解热量的流动，把数字转化为真实的舒适度，从中提炼出需求，再设计出系统。

## 团队

报告的各部分由我们共同撰写，热计算也一起完成，功能表是集体成果。Jocelin Cerfontaine 和 Flore Descroix 完成了问题的提出和报告的前期部分，Inès Wallon 和 Flore 绘制了牛角图和章鱼图，Inès 还主导了许多决策，决定走哪些方向、搁置哪些想法。

我提出把模块接到原有的新风管道上，这确定了最终的整体结构。我为系统和公寓建了模，在 Blender 5.2 中完成了渲染图和 66 秒的动画，并绘制了原理图和计算图表。

## 需求

系统必须为 12 到 50 平方米的客厅大幅降温，同时不能给空气增加任何湿度，因为对 Madeleine 来说，潮湿的空气会让炎热更难呼吸。白天窗户保持关闭，以免 41 °C 的空气进入，噪音要控制在一台小风扇的水平，耗电要低，也不允许使用制冷剂。系统还必须尊重建筑本身，因为在奥斯曼式立面上开孔费用高，而且需要业主委员会同意，而放在房间里的物件也要适合摆在客厅里。

由此我们定下目标：比初始的 32 °C 至少低 8 °C，并提出问题：如何在热浪中以被动、安静、不用空调的方式，让客厅降温近 10 °C？

## 从热虹吸到冷吊顶

我们从航空航天出发，参考了现有的设计，尤其是 <a href="https://leap71.com">LEAP 71</a> 的 3D 打印换热器，它们极细的通道和内部结构把我们引向了热虹吸。我们也研究过印度设计的 <a href="https://positivr.fr/the-beehive-ruche-climatisation-eau-argile-inde/">The Beehive</a>，一组浇水的陶土管，仅靠蒸发就能冷却空气，但我们最初选择了热虹吸。

这个选择卡在了一点上。热虹吸只是把热量从一处搬到另一处，没有来自室外的新鲜空气，它根本无法让房间变凉。于是我们重新拾起蒸发冷却，在多个模型之间反复迭代。第一个版本用移动空调的软管从窗户引入室外空气，但软管沿途热损失太大，窗户也得留一条缝。我们还放弃了航空航天式的换热器外形，它太复杂，收益却有限。

随后，概念发生了本质变化。我们不再追求一台吹冷风的设备，而是寻找一个通过辐射和对流吸收房间热量的冷表面，以及一种快速把热量运到室外的方式。于是有了技术吊顶的想法：吊顶与客厅隔开，新风管道从中穿过，奥斯曼式公寓的层高正好能容纳 28 厘米的吊顶夹层。剩下的，就是把陶土模块也接到同一套新风系统上。

## 陶土模块

模块大小如一张凳子，黄铜圈固定着约五十根陶土管，下方是一块兼作水箱的黑色石材底盘。一个小水泵把水抽到顶部的布水管，让水沿陶土管流下，同时炎热干燥的室外空气经一根风管从吊顶下来，进入黄铜圆环，在黄铜与陶土管之间沿湿面流动，变湿后再经另一根风管返回。水蒸发时吸收热量，使陶土管接近湿球温度，在 41 °C、相对湿度 20 % 的条件下约为 22 °C。在后部，风扇通过一圈镂空进风圈吸入室内空气，把它送进陶土管内部，流过干面，出风约 24 °C，且完全没有增加湿度。这正是间接蒸发与普通蒸发式冷风机的区别，后者会让房间变得潮湿。

{% set stlOnly = 0 %}{% include "partials/stl-viewers.njk" %}

查看器的按钮可以让模块的零件合拢或分开：水箱和水、支脚、陶土管束、圆环、风扇叶轮、让叶轮吸入室内空气的镂空进风圈、黄铜后盖、两根室外空气风管，以及带水泵的布水管。

## 吊顶

吊顶上，阳极氧化铝板吸收房间的热量。铝板背面粘贴着折成之字形的铜制脉动热管，组成密集的网络，以超过 50,000 W/(m·K) 的有效导热系数把热量送到新风管道，矿棉板则为吊顶夹层保温，使热量不会回到房间。

{% set stlOnly = 1 %}{% include "partials/stl-viewers.njk" %}

热管一直延伸到以法兰装在管道上的金属 3D 打印 gyroid 结构换热器，由排风把热量带到室外。这种结构在很小的体积内提供极大的换热面积，对气流的阻力却很小，下方的剖切展示了它的通道网络。

{% set stlOnly = 2 %}{% include "partials/stl-viewers.njk" %}

模块排出的湿空气经一根沿技术立管上升的保温软管，汇入同一根新风管道。最初，模块通过两个相距至少 50 厘米的独立开孔吸入新风、排出湿空气，后来我们改用新风出口上的同心风帽：外圈吸入新风，中心管排出排风和湿空气。因此整个系统只使用一个外墙开孔，而且是原本就有的那个。

## 数据

我们把稳态下的房间建模为一个电路，每一种换热都对应一个以 W/K 为单位的热导。参考房间面积 12 平方米，高 2.5 米，有 10 平方米的保温外墙，穿过墙体进入的热量经两条并联支路排出：一条是模块（约 25 W/K，每小时蒸发 0.5 千克水，吸收 314 W），另一条是吊顶，其铝板（132 W/K）与新风空气的热容串联。

在标准新风量 60 m³/h 下，房间平衡在 23.6 °C，比初始低 8.4 °C，新风量为 120 m³/h 时降到 23.3 °C。在只有一个模块的 50 平方米房间里，空气温度视风量保持在 24.6 至 25.5 °C 之间。

最有价值的结论在别处。铝板能吸收 132 W/K，但新风空气只能带走 20 到 40 W/K，因此限制系统的是新风量，如果不同时提高风量，扩大吊顶面积毫无用处。另一方面，覆盖整个顶面的冷吊顶会降低房间的平均辐射温度，而由于人体约一半的热量通过辐射散失，体感温度会降到 23 °C 以下，低于空气温度。

## 局限与后续

Thermocyclim 是一项研究，没有制作样机。模型忽略了窗户的得热以及电器和人体的散热，这些会让平衡温度略有升高；模块的换热效率是假设值，并非实测。下一步应该制作一个模块，测量它的真实效率和耗水量，检验风扇噪音，估算安装成本，并为大房间考虑多个模块或更大的新风量。完整的法语报告见下方文档。

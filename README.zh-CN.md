# Tesla Model X Plaid：程序化全车爆炸图（中文版）

[在线交互查看器（英文默认版）](https://guoyunfeifeifei.github.io/tesla-model-x/) · [中文 3D 查看器](https://guoyunfeifeifei.github.io/tesla-model-x/zh/) · [中文标注爆炸图](https://guoyunfeifeifei.github.io/tesla-model-x/zh/plate.html) · [English README](README.md)

![Tesla Model X Plaid 整车渲染](renders/hero_assembled.jpg)

本仓库是 2023 Tesla Model X Plaid 的场景化、可交互程序化复原：**588 个独立命名零件**，包含六座座舱、鹰翼门双段机构、三电机驱动、空气悬架、制动系统、热管理，以及 **5 个模组共 7,920 颗真实三维 18650 电芯**的电池包。英文版为 GitHub Pages 默认入口，中文版保留在 `/zh/`，两个版本的 3D 查看器右上角可互相切换。

## 在线入口

| 页面 | 地址 |
|---|---|
| 3D 查看器（English） | https://guoyunfeifeifei.github.io/tesla-model-x/ |
| 3D 查看器（中文） | https://guoyunfeifeifei.github.io/tesla-model-x/zh/ |
| 标注爆炸图（English） | https://guoyunfeifeifei.github.io/tesla-model-x/plate.html |
| 标注爆炸图（中文） | https://guoyunfeifeifei.github.io/tesla-model-x/zh/plate.html |

## 查看器操作

- 拖动左侧滑块 0–100% 分解或合拢 588 个零件；顶部预设：整车 / 爆炸图 / 前脸 / 底盘·三电 / 电池包 / 座舱。
- 6 个结构层可独立显隐：车身外观、车门与鹰翼门、座舱、电池系统、电驱与底盘、车轮与制动。
- 单击任意零件查看分组、材质、爆炸向量与说明；右侧「部件库」支持关键词搜索并自动分解聚焦。
- 爆炸状态下自动显示并避让结构标注；支持线框、自动旋转；快捷键 `E` 分解/合拢、`L` 标注、`R` 旋转、`Esc` 取消选择。

## 模型规模

| 指标 | 数值 |
|---|---:|
| 命名零件（GLB 节点） | 588 |
| 结构层 / 分组 | 6 / 33 |
| 渲染三角面（装配 / 爆炸） | 789,082 / 789,080 |
| 电池电芯 | 7,920 颗（5 模组 × 22 行 × 72 并，18650） |
| 驱动电机 | 3 台（前 1 + 后 2，合计 1,020 hp） |
| 轮毂轮胎 | 22″ Turbine；前 265/35 R22，后 285/35 R22 |
| 水密性校验 | 588 / 588 通过（装配态与爆炸态） |
| 模型文件 | 66.8 MB GLB |

## 精度说明

本模型是展示与学习用途的程序化工程复原，不是 Tesla 原厂 CAD 或逆向扫描。

- 与公开数据对齐的部分：5,057 × 1,999 × 1,680 mm 外廓、2,965 mm 轴距、前后悬与轮距、22″ 轮胎轮毂规格、395/365 mm 制动盘、Plaid 三电机与 7.56:1 终传比、7,920 颗 18650 电芯与 110s72p 拓扑、2+2+2 六座、17″ 中控屏与鹰翼门双铰链结构。
- 近似部分：外观曲面、灯组与前脸细节、尾门边缘依据公开照片与线稿按比例重建，与实车存在可见差异；内部件位置依据公开架构布置，为便于阅读爆炸图有少量平移；原厂上万个卡扣、密封胶条、线束端子与冲压细节无法从公开资料逐一复原，模型以 250 处螺纹紧固件定义（成组重复后数量更多）和结构简化表达装配关系。
- 不含制造公差、材料牌号、焊接/涂胶工艺与碰撞数据，不得用于生产、维修、认证或商业仿制。Tesla、Model X、Plaid 为 Tesla, Inc. 商标，本项目与 Tesla 无关。

完整来源与参数研究见 [docs/research.zh-CN.md](docs/research.zh-CN.md) 与英文版 [docs/research.md](docs/research.md)。校验记录见 [docs/verification.zh-CN.md](docs/verification.zh-CN.md)。参考图片许可见 [CREDITS.md](CREDITS.md)。

## 仓库结构

```
index.html                 英文 3D 查看器
app.js                     英文查看器逻辑与分组说明
style.css                  共用样式
plate.html                 英文标注爆炸图页面
zh/                        中文 3D 查看器与中文爆炸图页面
assets/
  model.glb                装配态 GLB，588 个零件
  manifest.json            588 个零件的爆炸向量与说明
  exploded_diagram_en.png  英文爆炸图（2560×1440）
  exploded_diagram_zh.png  中文爆炸图（2560×1440）
vendor/                    Three.js r187 本地模块
fonts/                     Barlow / Barlow Condensed（SIL OFL）
renders/                   README 使用的网页优化渲染图
docs/                      中英文研究文档与校验记录
CREDITS.md                 Wikimedia Commons 参考图片许可
```

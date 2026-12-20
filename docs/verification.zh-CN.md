# 校验记录 / Verification

日期：2026-12-20 · 工具：Bob 0.1.9、Python 3.12、Node.js 26、Chromium（Playwright headless）

## 1. 几何校验（bob eval --json）

| 项目 | 装配态 | 爆炸态 |
|---|---:|---:|
| 命名零件 | 588 | 588 |
| ok | true | true |
| watertight = false 的零件 | 0 | 0 |
| 渲染三角面（bob render 日志） | 789,082 | 789,080 |
| 生成/校验耗时 | ~17 s | ~20 s |

- 校验文件：`out/asm_eval.json`、`out/exp_eval.json`
- 说明：部分分组硬件（如轮螺母、螺栓组、电池母排、多块脚垫）在 Bob 中为多组件（components > 1）并产生 “N separate pieces” 提示，但每个实体是水密流形，整体 `watertight=true`。这属于预期的分组硬件命名方式。

## 2. GLB / manifest 一致性

- `manifest.json`：588 条，名称唯一，33 个 group，0 条空描述。
- `tesla_model_x_assembled.glb`：588 个 mesh 节点，588 个材质；manifest 与 GLB 节点名称 **双向 0 缺失**。
- GLB 使用扩展：`KHR_materials_clearcoat`、`KHR_materials_transmission`、`KHR_materials_ior`、`KHR_materials_emissive_strength`。
- 电池电芯：`batt_module_1_cells` 的 `at=[...]` 共 **1,584** 个位置；5 个模组共 7,920 个圆柱电芯。
- 坐标：Bob Z-up (x,y,z) → glTF Y-up (x, z, −y)；查看器按同一映射转换爆炸向量。

## 3. 交互式查看器（Chromium headless + SwiftShader WebGL）

| 检查 | 结果 |
|---|---|
| 加载模型 | 588 个部件全部载入 |
| 页面错误 | 0 |
| 预设切换（整车/爆炸图/前脸/底盘·三电/电池包/座舱） | 正常 |
| 部件库搜索 “battery” | 57 / 588 命中 |
| 列表点击 `batt_module_3_cells` | 信息卡显示名称、模组说明、材质 `cell_wrap`、爆炸向量 (0.28, 1.32, −0.82) m，自动分解至 86% 并聚焦到 1,584 电芯模组 |
| 3D 画布点击 | 成功选中 `front_bumper_fascia` |
| 层开关计数 | 车身外观 131、车门与鹰翼门 80、座舱 158、电池系统 49、电驱与底盘 112、车轮与制动 58；合计 **588** |

## 4. 终检清单

- [x] 整车装配态可渲染、可导出 GLB
- [x] 爆炸态与整车共用同一套 588 零件与爆炸向量
- [x] 所有命名实体水密
- [x] 查看器可离线打开（本地 HTTP 服务）
- [x] 参考图片与许可记录完整

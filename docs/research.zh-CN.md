# Tesla Model X Plaid（2023）参考研究与建模依据

> 本文记录程序化复原所选定的车型配置、公开参数、结构研究结论、参考图片与许可，以及模型的精度边界。所有尺寸以公开官方数据为锚点，造型与内部布置依据公开照片、维修手册、拆解报道与公开线稿进行比例重建。

## 1. 车型与配置选择

| 项目 | 选择 |
|---|---|
| 车型 / 年款 | Tesla Model X Plaid, 2023 |
| 车身颜色 | Stealth Grey（隐形灰金属漆） |
| 轮毂 / 轮胎 | 22″ Turbine（Onyx Black），前 265/35 R22，后 285/35 R22 |
| 内饰 | 六座 2+2+2，白色真皮 + Alcantara 嵌饰，胡桃木饰板，Yoke 方向盘 |
| 制动 | 红色卡钳；前 395 × 32 mm / 后 365 × 28 mm 通风打孔盘 |
| 电池 | 5 模组 × 1,584 颗 18650 电芯 = 7,920 颗，110s72p，约 100 kWh / 407 V |
| 驱动 | 三电机四驱：前 1 × 250 kW，后 2 台（合计 500 kW，碳纤维缠绕转子） |

选择 Plaid 的原因：它是 Model X 产品线中动力系统与后驱结构最具代表性的版本（后双电机 + 前单电机），同时 2021+ 改款带来了贯穿式黑条前脸、17″ 横屏与后排屏、Yoke 方向盘等可辨识特征。

## 2. 官方尺寸与整车参数

| 参数 | 数值 | 来源 |
|---|---|---|
| 车长 × 车宽（不含后视镜）× 车高 | 5,057 × 1,999 × 1,680 mm（中悬架高度） | Tesla Model X Owner's Manual, Exterior Dimensions |
| 含后视镜宽度 | 2,271 mm | 同上 |
| 轴距 | 2,965 mm | 同上 |
| 前悬 / 后悬 | 988 / 1,104 mm | 同上 |
| 前 / 后轮距 | 1,705 / 1,710 mm | 同上 |
| 离地间隙（最低 / 中 / 最高） | 146 / 166 / 206 mm | 同上 |
| 整备质量（Plaid） | 约 2,455–2,468 kg（5,412–5,441 lb） | EV Specifications / Tesla 页面（5,434 lb） |
| 风阻系数 | 0.24 Cd | Tesla Model X 官方页面 |
| 0–60 mph / 最高时速 | 2.5 s / 163 mph | Tesla Model X 官方页面 |
| 综合功率 | 1,020 hp | Tesla Model X 官方页面 |
| 续航（EPA est.） | 335 mi（Plaid，22″ 轮毂时约 311–330 mi） | Tesla 官方页面 / EveryTesla |
| 行李箱容积 | 94.5 cu ft（含前备箱，最大） | Tesla 官方页面 |

模型坐标系：+X 车头，+Y 车左侧，+Z 向上，地面 Z=0。车身主体包络 X 范围约 ±2.4985 m，前后保险杠蒙皮、T 标与尾部饰件把总长补足到 5.057 m；后视镜外缘约 ±1.135 m，对应 2.271 m 含镜宽度。轴荷中心按前悬 0.988 m、轴距 2.965 m 定位：前轴 X=+1.5405 m，后轴 X=−1.4245 m；前/后轮心横向 ±0.8525 / ±0.855 m；22″ 轮胎滚动半径 0.37215 / 0.37915 m。

## 3. 轮毂、轮胎与制动

| 参数 | 前 | 后 | 来源 |
|---|---|---|---|
| 轮毂规格 | 22 × 9.0J，ET +40 | 22 × 10.0J，ET +35 | Owner's Manual / Unplugged Performance / Tsportline |
| 轮胎规格 | 265/35 R22 102W XL（直径约 744 mm） | 285/35 R22 106W XL（直径约 758 mm） | Owner's Manual / TesRef |
| PCD / 中心孔 | 5 × 120 / 64.1 mm | 5 × 120 / 64.1 mm | TesRef / T Sportline |
| 轮螺母 | 21 mm 六角，M14 × 1.50，129 lb-ft（175 Nm） | 同左 | Owner's Manual / Unplugged Performance |
| 制动盘 | 395 × 32 mm，通风 | 365 × 28 mm，通风 | Tesla 2021+ Service Manual（Brakes）；Model X Owner's Manual |
| 卡钳 | 四活塞固定式 | 单活塞浮动式 + 电子驻车 | Service Manual（Brakes） |
| 制动片厚度（新） | 10.5 mm | 8.5 mm | Owner's Manual |
| 轮胎气压 | 42 psi（290 kPa） | 42 psi（290 kPa） | Owner's Manual |

模型实现：轮毂为 10 叶扭曲涡轮叶片放样 + 轮辋圆环 + 带 5 个凹窝的中心毂；每只轮胎包含 4 条周向主沟槽、128 条横向刀槽（64×2 组交错）、胎侧环与轮辋保护环；每只轮螺母、气门嘴、中心盖 T 标单独命名；制动盘含双摩擦环、32 片通风筋、54 个交叉钻孔、独立合头、5 根 M14 轮毂螺栓、3 颗沉头固定螺钉；卡钳为环形扇区整体铸造造型 + 加强筋 + 活塞窗 + 2 颗 M12 安装螺栓 + 4 颗 M8 桥接螺栓 + 放气嘴 + 制动软管。全车四轮合计 58 个命名零件（24 轮组 + 34 制动）。

## 4. 三电系统（Plaid Tri-Motor）

### 4.1 驱动单元

Tesla 官方与多家拆解报道确认，Model X Plaid 采用前 1、后 2 的三电机布局：前电机 250 kW，后两台电机合计 500 kW；每台后电机拥有独立逆变器与单速减速箱，实现左右轮独立扭矩矢量分配。Plaid 电机为永磁同步磁阻电机（PMSRM），转子采用碳纤维缠绕套筒以承受高转速离心力；冷却方式为油冷 + 液冷。Plaid 前后终传比均为 7.56:1（Long Range 后驱为 9.04:1）。

模型为每台驱动单元建立 17 个命名零件：带纵向/环向散热筋的电机壳体、定子铁芯、铜质发卡绕组、碳纤维套筒转子、前后轴承、8 颗贯穿螺栓、逆变器壳体、3 相高压橙色接插件、控制 PCB、电容组、铜排、可拆上盖与 20 颗盖板螺栓、减速箱壳体、可滑出的减速箱端盖与 8 颗盖板螺栓、14/36 齿减速齿轮组与差速器、输出法兰（6 颗法兰螺栓）、油泵与油冷换热器。前单元另有贯穿式中间轴（jackshaft）把动力传到右前轮。

### 4.2 动力电池包

公开拆解（Munro Live 等，经 InsideEVs / Tesla Oracle 总结）给出的 Plaid 电池架构：

- 5 个大模组，每个模组 22 行 × 72 并 = 1,584 颗 18650 型 NCA 电芯；全包 7,920 颗，110s72p；
- 约 99–100 kWh 总容量、约 95 kWh 可用，标称 407 V；
- 4 个铸铝结构件分隔 5 个模组，并集成冷却管路与线束隔离；
- 18650 电芯供应商为 Panasonic Energy（日本工厂），并非 4680 或 2170。

模型中的电池包（group `battery`，49 个命名零件）严格按 5 × 1,584 = **7,920 个独立圆柱电芯网格**生成：
- 每颗电芯为 r=9.0 mm、h=65 mm 的圆柱，节距 19.2 mm；单个模组 22×72 阵列，共 1,584 个圆柱体；
- 每个模组还包括：玻纤增强塑料框架（底托、端板、边梁、5 条分隔筋、四角吊耳）、22 条激光焊接母排（铜色，两端带极耳）、电压/温度采样线束、蛇形液冷带（4 程 + 3 个 U 形弯 + 进出液接头）、橙色高压端子块与端板；
- 电池包层级包括：底护板、带冷却板的挤压铝托盘、纵横加强筋、4 个铸铝模组隔梁、周边安装法兰、20 颗 M12 安装螺栓、2 个冷却液快插口、高压警告标签、压缩密封条、顶盖、顶盖加强筋、2 张警示标签、20 颗 M12 顶盖螺栓；
- 前端高压电子仓包括 BMS 控制板、采集/隔离芯片、2 个低压线束连接器、2 个主接触器、烟火式熔断器（pyrofuse）、铜排、2 根橙色高压输出线缆，以及模组间 8 根铝母排。

### 4.3 热管理

模型包括前防撞梁与两个吸能盒（8 颗螺栓）、低温散热器 + 高压散热器双芯体、4 个水室、4 根冷却软管、Octovalve 多通阀及执行器、超级歧管（3 路支管）、2 个电子水泵、冷却液膨胀壶（黄色压力盖）、制动液壶。全部位于前舱，拆下前备箱与机盖后在爆炸图中可见。

## 5. 底盘与悬架

Owner's Manual 技术规格：前双叉臂独立悬架、后多连杆独立悬架、空气弹簧 + 自适应减振器、前/后防倾杆；转向为可变传动比齿条齿轮电动助力，2.33 圈锁到锁，最小转弯直径约 12.3–12.4 m。

模型实现：
- 前副车架（盒形梁 + 对角撑 + 4 个 75 mm 液压衬套 + 4 颗 M14 螺栓），后副车架（铸铝 cradle + 交叉撑 + 驱动单元托架 + 4 个 85 mm 衬套 + 4 颗 M14 螺栓）；
- 前轮：转向节/轮毂载体、上/下叉臂（球头 + 衬套）、5 褶空气弹簧、CDC 减振器、顶部 3 颗螺母、防倾杆与 2 根吊杆；
- 后轮：轮毂载体、五连杆（上外倾、上束角、下弹簧、拖曳、下外倾）、弹簧座垫、空气弹簧 + 减振器、防倾杆与吊杆；
- 转向机、EPS 电机/ECU、左右拉杆、转向中间轴与万向节；三根半轴 + 前贯穿轴，共 10 个内外球笼防尘套；
- 前/后底部空气动力学护板与 5 片后扩散器导流鳍。

## 6. 鹰翼门（Falcon Wing Doors）与车身

Tesla 维修手册 Tech Note TN-16-11-002 与 Jalopnik/Teslarati 对双铰链机构的解释：
- 鹰翼门是“双铰链、双段”结构：**上段门**（车顶玻璃 + 侧窗框）绕车顶中脊的主铰链（primary hinge）上掀；**下段门**（车门下体）通过次铰链（secondary hinge）与上段连接，先向外摆出，再由电动撑杆/扭簧把上段抬起；
- 每侧有 2 根高张力扭簧（位于主铰链附近）和 2 根电动机械撑杆（前、后），将门在低矮空间内先外摆再上抬；
- 维修手册给出主铰链螺栓扭矩 24–38 Nm、锁扣 22 Nm 等参考值；
- 门体带超声波传感器与防夹功能；2015–2020 与 2021+ 下段门存在零件号差异与改装流程。

模型处理：
- 车身主壳采用 26 mm 中空铝合金壳体（放样 + 内腔布尔），前门、后门下段、鹰翼门侧窗与车顶开孔全部真实切出；车门、翼门、机盖、保险杠蒙皮均为独立外层覆盖件，爆炸时从车身移开后可看到内部空腔与门洞；
- 鹰翼门总成 34 个命名零件：左右侧窗玻璃 + 黑色密封框、车顶玻璃 + 陶瓷黑边、车顶外侧漆面轨条、车顶内衬、窗框内衬、白色真皮拉手、主铰链 + 2 颗 M10 螺栓、次铰链、前后扭簧（7 圈螺旋弹簧实体）、前/后电动机械撑杆、锁扣、橙色线束、B 柱开关；
- 前车门 14 个零件：门外皮、密封条、玻璃、内饰板、白色皮革嵌饰、扶手 + 拉手、200 mm 扬声器 + 镀铬圈、车窗开关、内释放把手、2 个铰链 + 4 颗螺栓；后门下段同样有独立内外板、密封条、铰链与内饰；
- 外覆盖件：前/后保险杠蒙皮为贴合车头/车尾曲面的薄壳（真实包覆到翼子板/后翼子板），带下进气格栅 4 片主动格栅叶片、两侧垂直空气幕与竖向 LED、6 颗超声波雷达、前摄像头、T 标；尾部有贯穿式亮黑饰条、TESLA 字标、T 标、PLAID 徽标、牌照框、后摄像头、主动尾翼（含 2 个执行器与高位刹车灯）、扩散器与 6 片鳍片。

## 7. 座舱

- 六座 2+2+2：前排 2 张、第二排 2 张带内侧扶手、第三排 2 张；每张座椅由 11–12 个命名零件组成（坐垫、腿托、侧翼、Alcantara 嵌饰、靠背、靠背嵌饰、硬背壳 + 地图袋、对比缝线、头枕、2 根镀铬导杆、底座、滑轨、电机 + 丝杠、4 颗固定螺栓、锁扣 + 红色释放按钮，第二/三排另有扶手）；
- 仪表台为 17 段截面放样的软触皮革主体，胡桃木饰条、镀铬线、氛围灯、4 个出风口 + 8 片镀铬叶片、中置扬声器、手套箱缝、12.3″ 仪表罩/边框/屏幕与 UI 图形；
- 17″ 中控屏：外壳、玻璃、12 个 UI 图形部件（车模可视化、地图/媒体卡片、底部 Dock 等），整体后倾 12°；
- Yoke 方向盘：圆角矩形管状轮缘、两个加粗真皮握把、中心毂 + 气囊盖、三根金属辐条、铬 T 标、2 组滚轮/触控按键；转向管柱与加速/制动踏板；
- 中央通道：前排通道主体、胡桃木滑盖、白色皮革扶手、双无线充电板、2 个 USB-C、2 个杯架、后排出风口；第二排通道 + 扶手 + 杯架 + 8″ 后屏（4 个彩色 UI 磁贴）；
- 门内饰板 24 件：前后门内衬、白色皮革嵌饰、扶手 + 拉手、扬声器、开关、内释放把手与后门鹰翼开关；
- 座舱饰件：地毯、7 块脚垫/后舱垫、声学前围、门槛压条、安全带 + 锚栓、内后视镜、双遮阳板、头顶控制台、氛围灯、货物地板。

## 8. 参考图片与许可

参考图片已保存于 `reference/`，来源为 Wikimedia Commons，元数据见 `reference/references.json`。

| 文件 | Wikimedia Commons 标题 | 作者 | 许可 |
|---|---|---|---|
| ref_01.jpg | Tesla Model X Plaid Shadow Grey 01 | Ethan Llamas | CC BY-SA 4.0 |
| ref_02.jpg | Tesla Model X Plaid Shadow Grey 02 | Ethan Llamas | CC BY-SA 4.0 |
| ref_03.jpg | Tesla Model X Plaid Front | Mpelas199 | CC0 |
| ref_04.jpg | Tesla Model X Plaid Front 2 | Mpelas199 | CC0 |
| ref_05.jpg | Tesla Model X Plaid Front 3 | Mpelas199 | CC0 |
| ref_06.jpg | Tesla Model X Plaid Back | Mpelas199 | CC0 |
| ref_07.jpg | Tesla Model X Plaid Interior 2 | Mpelas199 | CC0 |
| ref_08.jpg | Tesla Model X Plaid CCS2 Charger Port | Mpelas199 | CC0 |
| ref_09.jpg | 2023 Tesla Model X Plaid | Calreyn88 | CC0 |
| ref_10.jpg | 2024 Tesla Model X | Calreyn88 | CC BY-SA 4.0 |
| ref_11.jpg | 23 Tesla Model X Plaid | HJUdall | CC0 |
| ref_12.jpg | 2018 Tesla Model X 75D | Calreyn88 | CC BY-SA 4.0 |
| ref_13.jpg | Tesla Model X in Munich | AuHaidhausen | CC BY 4.0 |
| ref_14.jpg | 20260115 154743 Taichung Tesla Model X demo | Saimmx | CC0 |
| ref_15.jpg | Sliding inside the Tesla Model X | Steve Jurvetson | CC BY 2.0 |

辅助参考（仅用于比例与布局对照，不随交付再分发原始付费文件）：CAD-Blocks 公开预览线稿（俯视/侧视/前后视）、FreeCADFloorplans 公开预览线稿、Tesla 2015–2020 Model X Parts Guide PDF 目录页、OpenLane/GetOutlines 蓝图页信息。公开参考图仅作为造型与比例研究，不包含在 3D 模型网格中。

## 9. 主要公开来源

1. Tesla, Model X 官方产品页：https://www.tesla.com/modelx
2. Tesla, Model X Owner's Manual（2021+，PDF）：https://www.tesla.com/ownersmanual/modelx/en_us/Owners_Manual.pdf
   - Exterior Dimensions / Wheels and Tires / Brakes / Suspension Specifications / Subsystems
3. Tesla, 2021+ Model X Service Manual (Palladium)：
   - Brakes：https://service.tesla.com/docs/ModelX/ServiceManual/Palladium/en-us/GUID-04BAE2AD-4E18-4F13-8E69-F9A760203F28.html
   - Drive Unit - Rear (Plaid) / Inverter / Rear Gearbox and Halfshafts 目录
   - Rear Door Hinge - Secondary - Front - LH、Primary - Front - LH
4. Tesla, Tech Note TN-16-11-002 R1, Adjusting the Rear Doors (Falcon Wing Doors)
5. Tesla, 2015–2020 Model X Service Manual（挂车/车门/电池/驱动单元章节）：https://service.tesla.com/docs/ModelX/ServiceManual/en-us/
6. EV Specifications, 2023 Tesla Model X Plaid：https://evspecifications.com/en/model/48a9297
7. TesRef, Model X 22″ Turbine Wheels and Tires：https://tesref.com/wheel/model-x-22-turbine/
8. Unplugged Performance, Tesla Model X / Model X Plaid Wheel & Tire Fitment Guide：https://unpluggedperformance.com/tesla-model-x/wheel-and-tire-guide/
9. InsideEVs, "See Tesla Model S Plaid's New Battery Pack Exposed"（2021-10）与 "Tesla Model S Plaid battery module walkthrough with Munro Live"（2022-07）
10. Tesla Oracle, "Tesla has configured Model S Plaid battery pack for speed — Sandy Munro's teardown analysis"（2022-07-03）：5 模组 × 1,584 颗 = 7,920 颗，110s72p，约 99 kWh
11. InsideEVs, "See The Tesla Plaid's Dual-Motor Rear Drive Unit"（2021-10）：后副车架 + 双电机 + 双逆变器 + 碳纤维缠绕转子
12. Tesla 2021+ Owner's Manual, Subsystems：PMSRM、碳纤维缠绕转子、7.56:1 终传比、转向 2.33 圈、转弯直径 12.3 m
13. InsideEVs, "Let's Take A First Look At The Refreshed Tesla Model X Long Range"（2021-10）：外观变化、Yoke、屏幕与内饰
14. Jalopnik / Teslarati 对 Falcon Wing 双铰链、扭簧与电动撑杆的图解报道（2016）
15. Tesla 2015–2020 Model X Parts Guide（PDF 目录页，t-service.lv 镜像）：前/后驱动单元、螺栓规格与数量

## 10. 精度边界与诚实声明

本模型是**程序化工程风格复原（procedural reconstruction）**，不是 Tesla 原厂 CAD、不是逆向点云扫描，也没有供应商图纸。请在以下边界内理解“细致到螺丝钉”的目标：

- **能做到的**：整车外廓、轴距、轮距、轮胎外径、轮毂规格、制动盘直径、电池串并联数量、屏幕数量、座椅布局、鹰翼门双段结构等，均与公开官方/拆解数据对齐；模型由 **588 个独立命名网格**组成，覆盖外观、车门、玻璃、灯组、轮毂轮胎、制动、悬架、副车架、转向、三电机、电池（**真实 7,920 个电芯网格**）、热管理、六座内饰、门板、安全带、线束与大量紧固件；提供可滑动爆炸、分总成拆解与交互查看。
- **做不到字面意义上的“每一颗原厂螺丝、头发丝精度”**：原厂单车约有上万个紧固件、卡扣、密封胶条、线束分支与冲压/焊接细节，且大多数不可从公开资料获知；本模型以具有代表性的螺纹紧固件（六角/法兰/沉头、螺纹几何、轮螺母、卡钳螺栓、电池 M12、座椅 M10、铰链 M10 等）与结构件来表达装配关系，未逐一建模 Tesla 零件号级别的每个卡扣。整车外覆盖件与内饰为手工参数化曲面，局部曲线（尤其前脸、A 柱、尾门边缘）与实车存在可见差异；内部零件布置在满足公开架构关系的前提下做了可视化折衷，部分尺寸为估计值。
- **公差与用途**：模型不含制造公差、材料牌号、焊接/胶接工艺、碰撞安全与维修可制造性信息；不得用于生产、维修、安全认证或任何商业仿制。Tesla、Model X、Plaid 等名称为 Tesla, Inc. 的商标，仅用于说明所描绘的车型。
- **渲染与精度**：显示网格按视觉与体积闭合要求生成（绝大多数命名零件为水密流形），但并非 NURBS/STEP 级工程实体；文件为 glTF 2.0 / Bob-Pipe。

如果你的目标是进一步逼近“原厂件级”细节，可行的下一步是：选定一个子系统（例如前脸或后副车架），基于厂商零件目录图与高清拆解照片做局部重拓扑与逐件标注，再把该子系统替换回当前装配结构。

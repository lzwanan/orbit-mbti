# 题目来源与分数解读

星序用 [Myers & Briggs Foundation 的四组偏好说明](https://www.myersbriggs.org/my-mbti-personality-type/the-mbti-preferences/) 组织结果。四个字母依次表示精力来源、信息获取、决策依据和生活方式。题量分档由本项目设计。

## 题目核对表

| 位置 | 题号 | 依据和改动 |
| --- | --- | --- |
| 1–32 | Q1–Q32 | Eric Jorgenson (2015) 的 [OEJTS 1.2](https://openpsychometrics.org/tests/OJTS/development/OEJTS1.2.pdf) 第二页。保留原题序、两端顺序及五点选择，改写为中文第一人称。 |
| 33–92 | A 加数字 | [Open-Source Psychometrics Project 开发页](https://openpsychometrics.org/tests/OJTS/development/) Appendix A。数字为附录数据行从 1 开始的原始顺序，按原网页源码计，不包含表头，不要点击表头排序。每维选取 15 题，翻译并具体化，必要时交换展示方向。 |
| 93–144 | C01–C52 | 项目按四维概念编写的生活情境，每维 13 题。涉及学习、日常安排、共同决策与社交等。 |

每题在 [src/questions.ts](../src/questions.ts) 里包含题号、选择最右端时对应的字母、左端描述、右端描述。附录 A 发布的是不同自报类型在每题上的差异。一题可能涉及多个维度，扩展题的单维归属由本项目选定，方向按所选维度的数据核对。附录仅是候选题池，没有发布本站这一套 92 或 144 题组合。平衡程序交换扩展题两端时会同步反转计分键，确保各版本共用完全相同的前缀。

## 如何复算

- 选择值从左至右为 1、2、3、4、5。按 IE、SN、FT、JP 的顺序独立求和。题目右端对应字母为 E、N、T 或 P 时，计入选择值。否则计入 6 减选择值。
- 某维有 n 题，原始总分为 s。显示第二个字母的相对位置为 100 × (s − n) / (4n)，取整后显示。第一个字母显示其补数。分类在取整前完成。
- 以核心量表为例，每维 8 题，最低 8 分，最高 40 分。超过 24 分选择第二个字母。原量表把正好 24 分归于第一个字母，本站在报告中以 X 标记同分并开放候选类型对照。绝不将百分比解释为人群百分位、置信度、能力或复测概率。
- 高级报告另将最后 52 题按每维 13 题独立归一化，与前 92 题比较。差异也可能由措辞、题量或作答状态引起。
- 单元测试直接以原 PDF 第三页的四条公式核对核心分数。测试还覆盖 16 个极端方向、全中立、跨版本题序与非法答卷。

## 边界与许可

官方 [MBTI Global Step I 和 Step II](https://www.themyersbriggs.com/en-US/Access-Resources/MBTI-Global-Version) 分别为 92 和 143 题。本站的 92 题及 144 题均为独立组合，未使用[官方受限题本](https://www.themyersbriggs.com/en-US/Support/Copyright-and-Permissions)、官方常模、Step II 子量表或专有算法，也与 16Personalities 无关。中文译文和扩展组合尚未做独立的信效度验证。较长版本意味着更大的取样范围，不能据此推断更高准确率。仅供自我探索，不应用于招聘筛选、诊断或重大决策。

OEJTS 1.2 及附录 A 沿用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。中文改编、选编及 C 组情境题一并按相同许可提供。再分发应保留署名、来源、修改说明及许可链接，不得商用，改编需沿用相同许可。项目的程序代码适用 MIT。

## 星座

公历月日按[常用热带黄道日期表](https://time.com/5315377/are-zodiac-signs-real-astrology-history/)计算。元素、模式与守护星按[传统十二星座划分](https://www.astrology.com/zodiac-signs)编排。固定日期仅为近似值，交界日需要结合出生年份、时刻及时区才能精确定位太阳。星座文字是文化娱乐内容，不参与测验。

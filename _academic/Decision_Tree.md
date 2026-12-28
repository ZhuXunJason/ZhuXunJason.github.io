---
layout: article_unencrypt
title: 决策树
tags:
  - 学术
  - 学习笔记
  - 机器学习(ML)
date: 2026-04-06
featured_image: /assets/images/academic/decision-tree.jpg
excerpt: 决策树（Decision Tree）是一种树形结构的监督学习算法，可以用于分类和回归任务。
math: true
---

一棵决策树主要由三个部分构成：

- 根节点 (Root Node)： 树的起点，代表对数据进行的第一个特征判断。
  
- 内部节点 (Internal Node)： 承上启下的节点，代表根据上一层结果引出的后续判断条件。
  
- 叶子节点 (Leaf Node)： 树的末端，没有分支，代表最终的分类结果或预测数值。


## 训练：最优切分点

最优切分点的寻找有多种不同的策略。核心思想是计算数据的“不纯度”，找出切分前后数据不纯度下降最大的节点。

### 信息增益 (ID3)
ID3 算法使用**信息熵 (Entropy)** 来衡量数据的不纯度。熵越高，数据越混乱。

$$
H(D) = -\sum_{k=1}^{K} p_k \log_2(p_k)
$$


（其中 $K$ 是类别数，$p_k$ 是第 $k$ 类样本的比例）

决策树通过计算划分前后的熵差值，即**信息增益**，来选择特征：

$$
IG(D, A) = H(D) - \sum_{v=1}^{V} \frac{\lvert D^v\rvert}{\lvert D\rvert} H(D^v)
$$


### 信息增益率 (C4.5)
信息增益有一个致命弱点：偏好取值极其多（如身份证号）的特征。C4.5 引入了**特征的固有值 (Intrinsic Value, IV)** 作为惩罚项：

$$
IV(A) = -\sum_{v=1}^{V} \frac{\lvert D^v\rvert}{\lvert D\rvert} \log_2 \left( \frac{\lvert D^v\rvert}{\lvert D\rvert} \right)
$$


进而计算**增益率**：

$$
Gain\_Ratio(D, A) = \frac{IG(D, A)}{IV(A)}
$$


### 基尼系数 (CART)
CART（分类与回归树）是目前最主流的实现方式（如 `scikit-learn` 的默认底层）。它只构建**二叉树**。

在分类任务中，它使用计算效率更高的**基尼系数**代替信息熵：

$$
Gini(D) = 1 - \sum_{k=1}^{K} p_k^2
$$


<div class="callout note">
<p><strong>如何处理回归问题</strong></p>
<p>将连续特征值从小到大排序，取相邻两个值的均值作为候选阈值 $t$。针对每个候选阈值，将数据划分为 $\le t$ 和 $> t$ 两部分，计算不纯度下降量。</p>
<p><strong>如何处理部分特征缺失的数据</strong></p>
<p>计算信息增益时，只在无缺失的数据上计算，然后乘以一个折扣率（无缺失数据在所有数据的占比）</p>
<p>如果训练样本缺失了划分特征，它会按照权重同时进入所有子节点。</p>
</div>

<div class="callout example" title="例题：含缺失值数据集的决策树根节点划分" markdown="1">

已知“周末是否去野餐”的 5 条训练样本（初始权重均为 $w_i = 1$），其中样本 5 的“天气”属性缺失。对数以 $2$ 为底，规定 $0\log_2 0 = 0$。

| 样本编号 | 特征 $A_1$：天气 | 特征 $A_2$：湿度 | 标签 $y$：去野餐 |
| :---: | :---: | :---: | :---: |
| 1 | 晴 | 低 | 是 |
| 2 | 晴 | 低 | 是 |
| 3 | 雨 | 高 | 否 |
| 4 | 雨 | 低 | 否 |
| 5 | **？（缺失）** | 低 | 是 |



记特征 $A$ 上无缺失值的样本子集为 $\tilde{D}$，无缺失样本的权重占比为 $$\rho = \dfrac{\sum_{x \in \tilde{D}} w_x}{\sum_{x \in D} w_x}$$，各分支 $v$ 在 $\tilde{D}$ 中的权重占比为 $$\tilde{r}_v = \dfrac{\sum_{x \in \tilde{D}^v} w_x}{\sum_{x \in \tilde{D}} w_x}$$。

**特征 $A_1$（天气）**：无缺失子集 $\tilde{D} = \lbrace 1, 2, 3, 4 \rbrace$（标签 $y$ 2 是 2 否），无缺失占比 $\rho_1 = \dfrac{4}{5}$。

- 划分前纯度：$H(\tilde{D}) = -\sum p_k\log_2 p_k=- \dfrac{1}{2}\log_2 \dfrac{1}{2}- \dfrac{1}{2}\log_2 \dfrac{1}{2}=1$，$Gini(\tilde{D}) = 1-\sum p_k^2=1-0.25-0.25=0.5$。
- 划分后：均完全纯净，$H$ 与 $Gini$ 均为 $0$。$$\tilde{r}_{\text{晴}} = \tilde{r}_{\text{雨}}=0.5$$。

**特征 $A_2$（湿度）**：无缺失子集 $\tilde{D} = D$（标签 $y$ 3 是 2 否），无缺失占比 $\rho_2 = 1$。

- 划分前纯度：$H(D) = -\dfrac{3}{5}\log_2\dfrac{3}{5} - \dfrac{2}{5}\log_2\dfrac{2}{5} \approx 0.971$，$Gini(D) = 1 - (\dfrac{3}{5})^2 - (\dfrac{2}{5})^2 = 0.480$。
- 划分后：
  - `低`：$$\tilde{r}_{\text{低}} = 0.800$$，$H(\text{低})=-\dfrac{3}{4}\log_2\dfrac{3}{4}- \dfrac{1}{4}\log_2\dfrac{1}{4}\approx 0.811$，$Gini(\text{低}) =1-(\dfrac{3}{4})^2-(\dfrac{1}{4})^2= 0.375$。
  - `高`：$$\tilde{r}_{\text{高}} = 0.200$$，$H(\text{高}) = 0$，$Gini(\text{高}) = 0$。



**ID3（信息增益）：**

$$Gain(D, A) = \rho \cdot Gain(\tilde{D}, A) = \rho \cdot \left[ H(\tilde{D}) - \sum_{v=1}^{V} \tilde{r}_v H(\tilde{D}^v) \right]$$

- $Gain(D, A_1) = 0.8 \times \big[1.000 - (0.5 \times 0 + 0.5 \times 0)\big] = \mathbf{0.8}$
- $Gain(D, A_2) = 1.0 \times \big[0.971 - (0.8 \times 0.811 + 0.2 \times 0)\big] \approx \mathbf{0.322}$

**C4.5（信息增益率）：**

$$Gain\_Ratio(D, A) = \dfrac{Gain(D, A)}{IV(\tilde{D}, A)}, \quad IV(\tilde{D}, A) = -\sum_{v=1}^{V} \tilde{r}_v \log_2 \tilde{r}_v$$

- $IV(\tilde{D}, A_1) = -\left(0.5\log_2 0.5 + 0.5\log_2 0.5\right) = 1 \implies$ $$Gain\_Ratio(D, A_1) =  \mathbf{0.8}$$
- $IV(\tilde{D}, A_2) = -\left(0.8\log_2 0.8 + 0.2\log_2 0.2\right) \approx 0.722 \implies$ $$Gain\_Ratio(D, A_2) = \dfrac{0.322}{0.722} \approx \mathbf{0.446}$$

**CART（基尼增益）：**

$$\Delta Gini(D, A) = \rho \cdot \left[ Gini(\tilde{D}) - \sum_{v=1}^{V} \tilde{r}_v Gini(\tilde{D}^v) \right]$$

- $\Delta Gini(D, A_1) = 0.8 \times \big[0.500 - (0.5 \times 0 + 0.5 \times 0)\big] = \mathbf{0.4}$
- $\Delta Gini(D, A_2) = 1.0 \times \big[0.480 - (0.8 \times 0.375 + 0.2 \times 0)\big] = \mathbf{0.18}$



选定 **$A_1$（天气）** 作为根节点。非缺失样本以原权重 $w = 1$ 进入对应分支，缺失样本 5（标签为“是”，原权重 $w_5 = 1$）按各分支在 $\tilde{D}$ 中的权重占比 $$\tilde{r}_v$$ 更新权重 $$w'_5 = w_5 \cdot \tilde{r}_v$$，同时下传至两个分支（各分得权重 $1 \times 0.5 = 0.5$）。分配后各分支的类别权重统计如下：

| 分支 | 包含样本（及权重） | 正类（是）权重 | 负类（否）权重 | 总权重 |
| --- | :---: | :---: | :---: | :---: |
| **左分支（晴）** | $1(1),\thinspace 2(1),\thinspace 5(0.5)$ | $2 + 0.5 = 2.5$ | $0$ | $2.5$ |
| **右分支（雨）** | $3(1),\thinspace 4(1),\thinspace 5(0.5)$ | $0 + 0.5 = 0.5$ | $2$ | $2.5$ |

</div>

## 预测

- 分类树：叶子节点里哪类训练样本多，新数据就预测为哪一类。

- 回归树：最小化**平方误差 (Squared Error)**

$$SE(s) = \min_{j, s} \left[ \min_{c_1} \sum_{x_i \in R_1(j, s)} (y_i - c_1)^2 + \min_{c_2} \sum_{x_i \in R_2(j, s)} (y_i - c_2)^2 \right]$$

其中 $R_{1},R_{2}$ 是以 第 $j$ 个特征 分出的 $\lbrace x \mid x^{(j)} \le s \rbrace$ 和 $\lbrace x \mid x^{(j)} > s \rbrace$ 两个区域。 $c_{1},c_{2}$ 是这两个区域 $y$ 值平均值。

## 剪枝

为了防止决策树过拟合，可以划分验证集对决策树进行剪枝（包括预剪枝和后剪枝）。

---
layout: article_unencrypt
title: 线性模型
tags:
  - 学术
  - 学习笔记
  - 机器学习(ML)
date: 2025-08-16
featured_image: /assets/images/academic/linear-models.jpg
excerpt: 线性模型是有监督学习中最基础的参数化模型，通过特征的线性组合完成回归与分类任务，包括线性回归、逻辑回归以及常见的分类损失函数。
math: true
---
线性模型是[有监督学习](ML_Basic)中最基础的参数化模型，通过输入特征的线性组合 $\boldsymbol{w}^T\boldsymbol{x}+b$（结合可选映射函数）完成**回归**和**分类**任务。

## 训练过程

1. 对输入特征进行[数据预处理](ML_Basic)（如标准化或归一化），并确定初始 $\boldsymbol{w}, b$。
2. 计算成本函数（Cost）；为防止过拟合，可结合[正则化](ML_Basic)（如 $L_2$ 正则项）。
3. 利用[梯度下降与优化器](Gradient_Descent)更新 $\boldsymbol{w}, b$。
4. 重复步骤 2~3 若干次，得到最终参数。

## 线性回归
### 预测公式

线性回归的输出为连续的值，其预测公式为$$\hat{y}=\boldsymbol{w}^T\boldsymbol{x}+b$$
<div class="callout note">
<p>可以利用多项式组合自行创造一些新的特征，如 $x_1^2, x_2x_3$ 等，从而达到形式上的非线性拟合</p>
</div>


## 逻辑回归

### 预测公式

逻辑回归实际上属于分类任务，其输出为一系列离散的值，预测公式对线性回归的预测公式进行更多处理。
- 对于二元分类任务，需要将线性回归的值映射到0~1区间，然后以某个值（如0.5）为界确定预测标签。常用的一个映射函数是Sigmoid函数，它实际上代表$P(y=1)$

$$
\text{Sigmoid}(z)=\dfrac{1}{1+e^{-z}}
$$

预测公式为

$$
\hat{y}=\dfrac{1}{1+e^{-(\boldsymbol{w}^T\boldsymbol{x}+b)}}
$$

- 对于[多元分类任务](NN_Basic)，通常采用神经网络架构，映射函数主要采用Sigmoid函数的推广形式：Softmax函数。

---

#### Softmax

在多元分类任务中，原始预测输出为一个分数列表，我们需要变换为概率分布列表，代表每个类别的概率，然后选取最大值作为最终预测。

**为了防止原始分数列表 $\boldsymbol{z}$ 中有极端数字，造成后续计算溢出，通常会将 $\boldsymbol{z}$ 中的数据减去 $\boldsymbol{z}$ 中的最大值**，即

$$
\boldsymbol{z}_{\text{stable}}=\boldsymbol{z}-max(\boldsymbol{z})
$$

然后应用Softmax函数

$$
\text{Softmax}(\boldsymbol{z}_{\text{stable}})=\dfrac{e^{\boldsymbol{z}_{\text{stable}}}}{sum(e^{\boldsymbol{z}_{\text{stable}}})}
$$

---

## 成本函数

### 均方误差
线性回归的成本函数一般采用<mark>均方误差公式</mark>(其中 $m$ 为样本量)：

$$
cost=\dfrac{1}{2m}\sum (y-\hat{y})^2
$$

### 对数损失函数（交叉熵）

逻辑回归一般采用<mark>对数损失函数</mark>(交叉熵损失函数)，形式为：

- 二元分类 

$$
loss=-y\log \hat{y}-(1-y)\log(1-\hat{y})=
\begin{cases}
-y\log \hat{y} &y=1\\
-(1-y)\log(1-\hat{y}) &y=0
\end{cases}
$$

- 多元分类

$$
loss=-\sum y_i\log p_i
$$

$$
cost=\dfrac{1}{m}\sum loss
$$

<div class="callout tip" title="对数损失函数从何而来（最大似然估计）">
<p>最大似然估计是一种估计模型参数的方法， 目标是 找到能让“观测数据最可能出现”的参数值。
换句话说，我们假设数据是某个概率模型生成的，然后反过来找“哪个参数最可能产生这些数据”。</p>

<p>形式上，如果我们有样本 $(\boldsymbol{x}_1, y_1), \ldots, (\boldsymbol{x}_m, y_m)$，我们想最大化所有样本的联合概率(即最大化“似然函数” $L(w)$)：</p>

$$
L(w) = P(y_1,\ldots,y_m \mid \boldsymbol{x}_1,\ldots,\boldsymbol{x}_m; w)
$$

<p>因为多个样本是独立的，我们可以写成乘积：</p>

$$
L(w) = \prod_{i=1}^m P(y_i \mid \boldsymbol{x}_i; w)
$$

<p>通常我们会取对数方便求导，得到对数似然函数：</p>

$$
\ell(w) = \sum_{i=1}^m \log P(y_i \mid \boldsymbol{x}_i; w)
$$

<p>逻辑回归假设：给定输入 $\boldsymbol{x}$，输出标签 $y \in \lbrace 0,1 \rbrace$ 服从伯努利分布</p>

$$
\hat{y}=P(y=1 \mid \boldsymbol{x})
$$

<p>所以对于一个样本：</p>

$$
P(y \mid \boldsymbol{x}; w) = \hat{y}^y (1 - \hat{y})^{1 - y}
$$

<p>(这个公式能统一地表示 $y=1$ 和 $y=0$ 两种情况。)</p>

<p>带入对数似然函数中，得到：</p>

$$
\ell(w) = \sum_{i=1}^m \left[ y_i \log\hat{y} + (1 - y_i) \log(1 -\hat{y}) \right]
$$

<p>我们在训练时最小化它的相反数，即：</p>

$$
J(w) = -\ell(w) = \sum_{i=1}^m \left[ -y_i \log \hat{y}_i - (1 - y_i) \log (1 - \hat{y}_i) \right]
$$
</div>

### 多分类 SVM Loss（Hinge Loss）

除了对数损失函数，在线性分类器和[支持向量机](SVM)中还常采用<mark>多分类折页损失函数</mark>（Multiclass Hinge Loss / SVM Loss）。它直接使用原始类别分数向量 $\boldsymbol{z}$，无需通过 Softmax 转换为概率分布：

$$
loss = \sum_{j \neq y} \max(0,\; z_j - z_y + \Delta)
$$

$$
cost = \dfrac{1}{m}\sum loss
$$

其中 $z_y$ 为真实类别的得分，$z_j$ 为其他错误类别的得分，$\Delta$ 为安全间隔（Margin，通常取 $\Delta = 1$）。

该损失函数的直观含义是希望真实类别的得分至少比每个错误类别高出 $\Delta$：当 $z_y \ge z_j + \Delta$ 时，该项损失为 $0$；否则产生线性增长的损失。

<div class="callout note" title="与对数损失（交叉熵）的对比">
<ul>
<li><strong>对数损失（交叉熵）</strong>关注<strong>概率分布</strong>（通过 Softmax），即使样本已被正确分类，仍会持续推动真实类别的概率趋近于 1。</li>
<li><strong>SVM Loss</strong>关注<strong>分类间隔</strong>，只要真实类别得分超过其他错误类别一个安全间隔 $\Delta$，损失即归零，不再继续调整已经“足够安全”的样本。</li>
</ul>
</div>

---
layout: article_unencrypt
title: 循环神经网络
tags:
  - 学术
  - 学习笔记
  - 深度学习(DL)
date: 2026-05-18
featured_image: /assets/images/academic/rnn.jpg
excerpt: 循环神经网络 (Recurrent Neural Network, RNN) 是一种适合处理序列数据的神经网络，能够利用历史信息建模时序依赖。
math: true
---

现实中的很多数据天然带有顺序结构，处理这类序列任务的核心难点是：**当前时刻的输出，往往依赖于之前时刻的信息。**全连接网络（MLP）默认假设输入维度固定、各位置彼此独立，不擅长处理带上下文的信息。循环神经网络（Recurrent Neural Network, RNN）通过引入**隐藏状态（hidden state）**，让模型在处理当前输入时，同时携带过去的信息。

## RNN 的循环结构

RNN 在第 $t$ 个时间步接收当前输入(序列的第$t$个值)，并结合上一个时间步的隐藏状态，得到新的隐藏状态：

$$
\boldsymbol{h}_t = \phi(\boldsymbol{W}_{xh}\boldsymbol{x}_t + \boldsymbol{W}_{hh}\boldsymbol{h}_{t-1} + \boldsymbol{b}_h)
$$

再根据隐藏状态得到最终输出：

$$
\boldsymbol{y}_t = \boldsymbol{W}_{hy}\boldsymbol{h}_t + \boldsymbol{b}_y
$$

其中：

- $\boldsymbol{x}_t\$：第 $t$ 个时刻的输入
- $\boldsymbol{h}_t$：第 $t$ 个时刻的隐藏状态
- $\boldsymbol{y}_t$：第 $t$ 个时刻的输出
- $\phi$：激活函数，常见为 `tanh` 或 `ReLU`

将RNN沿时间维度展开

$$
\boldsymbol{h}_1 \rightarrow \boldsymbol{h}_2 \rightarrow \boldsymbol{h}_3 \rightarrow \cdots \rightarrow \boldsymbol{h}_T
$$

展开后RNN像一个多层的神经网络，但每一层共享同一组参数。


---

## RNN 的前向传播

给定一个长度为 $T$ 的序列 $(\boldsymbol{x}_1, \boldsymbol{x}_2, \dots, \boldsymbol{x}_T)$，RNN 会递归地更新隐藏状态：

$$
\boldsymbol{h}_t = \phi(\boldsymbol{W}_{xh}\boldsymbol{x}_t + \boldsymbol{W}_{hh}\boldsymbol{h}_{t-1} + \boldsymbol{b}_h)
$$

如果是序列分类任务，常见做法是只取最后一个时间步的隐藏状态来做预测：

$$
\hat{\boldsymbol{y}} = \boldsymbol{W}\boldsymbol{h}_T + \boldsymbol{b}
$$

如果是序列标注任务（如词性标注），则可能在每个时间步都输出一个预测。

---

## 通过时间的反向传播

RNN 的训练通常使用 **BPTT（Backpropagation Through Time）**。若总损失为：

$$
\mathcal{L} = \sum_{t=1}^{T}\mathcal{L}_t
$$

那么在计算梯度时，某个较早时刻的隐藏状态会影响后面很多步的损失，因此梯度会沿时间链不断相乘。这会带来**梯度消失**（梯度越来越小，早期信息难以学习）和 **梯度爆炸**（梯度越来越大，训练不稳定）问题。常见缓解方法有：梯度裁剪（Gradient Clipping）、使用更好的初始化策略，以及使用门控结构，如 **LSTM**。

<div class="callout tip" title="为什么会出现梯度消失/爆炸">
<p>RNN 在时间上反复乘以同一个状态转移矩阵 $\boldsymbol{W}_{hh}$ 及激活函数导数。如果这些连乘结果的范数长期小于 1，就容易消失；长期大于 1，就容易爆炸。</p>
</div>

---

## LSTM 

LSTM（Long Short-Term Memory）是 RNN 的一种改进结构，专门用于缓解长序列中的梯度消失问题。其关键思想是： **额外引入一条细胞状态（cell state）通路，用门控机制决定信息的保留、丢弃和写入。**



LSTM 在每个时间步主要计算以下几部分。

### 遗忘门（Forget Gate）

决定上一个时刻的细胞状态保留多少：

$$
\boldsymbol{f}_t = \sigma(\boldsymbol{W}_f[\boldsymbol{h}_{t-1}, \boldsymbol{x}_t] + \boldsymbol{b}_f)
$$

### 输入门（Input Gate）

决定当前输入中的新信息写入多少：

$$
\boldsymbol{i}_t = \sigma(\boldsymbol{W}_i[\boldsymbol{h}_{t-1}, \boldsymbol{x}_t] + \boldsymbol{b}_i)
$$

### 候选记忆（Candidate Memory）

生成当前可写入的候选内容：

$$
\tilde{\boldsymbol{c}}_t = \tanh(\boldsymbol{W}_c[\boldsymbol{h}_{t-1}, \boldsymbol{x}_t] + \boldsymbol{b}_c)
$$

### 更新细胞状态

$$
\boldsymbol{c}_t = \boldsymbol{f}_t \odot \boldsymbol{c}_{t-1} + \boldsymbol{i}_t \odot \tilde{\boldsymbol{c}}_t
$$

其中 $\odot$ 表示逐元素相乘。

### 输出门（Output Gate）

决定当前时刻对外输出多少信息：

$$
\boldsymbol{o}_t = \sigma(\boldsymbol{W}_o[\boldsymbol{h}_{t-1}, \boldsymbol{x}_t] + \boldsymbol{b}_o)
$$

最后得到隐藏状态：

$$
\boldsymbol{h}_t = \boldsymbol{o}_t \odot \tanh(\boldsymbol{c}_t)
$$


---

## 代码示例

```python
import torch
import torch.nn as nn

class SimpleRNNClassifier(nn.Module):
    def __init__(self, input_size, hidden_size, num_classes):
        super().__init__()
        self.rnn = nn.RNN(
            input_size=input_size,
            hidden_size=hidden_size,
            batch_first=True,
        )
        self.fc = nn.Linear(hidden_size, num_classes) # 用线性网络进行分类

    def forward(self, x):
        out, h_n = self.rnn(x)
        last_hidden = out[:, -1, :]   # 取最后一个时间步
        logits = self.fc(last_hidden)
        return logits
```



```python
import torch
import torch.nn as nn

class SimpleLSTMClassifier(nn.Module):
    def __init__(self, input_size, hidden_size, num_classes):
        super().__init__()
        self.lstm = nn.LSTM(
            input_size=input_size,
            hidden_size=hidden_size,
            batch_first=True,
        )
        self.fc = nn.Linear(hidden_size, num_classes)

    def forward(self, x):
        out, (h_n, c_n) = self.lstm(x)
        last_hidden = out[:, -1, :]
        logits = self.fc(last_hidden)
        return logits
```

与 `nn.RNN` 相比，`nn.LSTM` 会额外维护：

- `h_n`：最后时刻的隐藏状态
- `c_n`：最后时刻的细胞状态

因此更适合较长的序列建模。


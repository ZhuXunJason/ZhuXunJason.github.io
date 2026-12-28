---
layout: article_unencrypt
title: LeetCode 常见算法
tags:
  - 学术
  - 编程笔记
  - 算法
date: 2026-10-29
featured_image: /assets/images/academic/leetcode-algorithms.jpg
excerpt: 围绕 Leetcode Hot 100 与 Interview 150 整理常见算法、和解题模板。
math: true
toc: true
---

## 哈希表

哈希表通过“键 → 值”保存某种特征对应的一组元素,如数值对应的下标、字符对应的频次等等，使后续元素到来时能够平均以 $O(1)$ 的代价查到所需信息。需要寻找组内元素的共同特征作为键。

<div class="callout problem" markdown="1">
### 两数之和


<p class="problem-source"><span>简单</span><a href="https://leetcode.cn/problems/two-sum/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定一个整数数组 `nums` 和一个整数目标值 `target`，请你在该数组中找出 **和为目标值** *`target`* 的那 **两个** 整数，并返回它们的数组下标。

你可以假设每种输入只会对应一个答案，并且你不能使用两次相同的元素。

你可以按任意顺序返回答案。

**示例 1：**

```text
输入：nums = [2,7,11,15], target = 9
输出：[0,1]
解释：因为 nums[0] + nums[1] == 9 ，返回 [0, 1] 。
```

**示例 2：**

```text
输入：nums = [3,2,4], target = 6
输出：[1,2]
```

**示例 3：**

```text
输入：nums = [3,3], target = 6
输出：[0,1]
```

**提示：**

- `2 <= nums.length <= 10⁴`
- `-10⁹ <= nums[i] <= 10⁹`
- `-10⁹ <= target <= 10⁹`
- **只会存在一个有效答案**

**进阶：**你可以想出一个时间复杂度小于 `O(n²)` 的算法吗？

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def two_sum(nums, target):
    seen = {}  # 数值 -> 之前出现的下标
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
    return []
```

```cpp
vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;  // 数值 -> 下标
    for (int i = 0; i < (int)nums.size(); ++i) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {};
}
```

</div>

#### 分析

遍历到下标 i 时，seen 只保存此前元素的值及其下标，因此当前数 x 只需寻找补数 target-x，而不必重新遍历左边所有元素。若补数已存在，就得到两个不同位置组成的答案；否则才把 x 记入表中，等待后续元素与它配对。整个过程中，每对合法答案都会在较后出现的元素处被发现；在哈希操作平均为常数时间的前提下，时间为 $O(n)$，空间为 $O(n)$。

</div>

<div class="callout problem" markdown="1">
### 字母异位词分组

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/group-anagrams/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个字符串数组，请你将 字母异位词 组合在一起。可以按任意顺序返回结果列表。

**示例 1:**

**输入:** strs = ["eat", "tea", "tan", "ate", "nat", "bat"]

**输出:** [["bat"],["nat","tan"],["ate","eat","tea"]]

**解释：**

- 在 strs 中没有字符串可以通过重新排列来形成 `"bat"`。
- 字符串 `"nat"` 和 `"tan"` 是字母异位词，因为它们可以重新排列以形成彼此。
- 字符串 `"ate"`，`"eat"` 和 `"tea"` 是字母异位词，因为它们可以重新排列以形成彼此。

**示例 2:**

**输入:** strs = [""]

**输出:** [[""]]

**示例 3:**

**输入:** strs = ["a"]

**输出:** [["a"]]

**提示：**

- `1 <= strs.length <= 10⁴`
- `0 <= strs[i].length <= 100`
- `strs[i]` 仅包含小写字母

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
from collections import defaultdict

def group_anagrams(strs):
    groups = defaultdict(list)
    for s in strs:
        key = ''.join(sorted(s))
        groups[key].append(s)
    return list(groups.values())
```

```cpp
vector<vector<string>> groupAnagrams(vector<string>& strs) {
    unordered_map<string, vector<string>> groups;
    for (const string& s : strs) {
        string key = s;
        sort(key.begin(), key.end());
        groups[key].push_back(s);
    }
    vector<vector<string>> ans;
    for (auto& [key, group] : groups) ans.push_back(group);
    return ans;
}
```

</div>

#### 分析

字母异位词的字符顺序可以不同，但排序后的字符串一定相同，因此先把每个字符串转换为统一的排序键，再将原字符串加入对应分组。例如 eat 和 tea 都会映射到 aet，而 tan 映射到 ant，不需要逐组寻找可以合并的位置。这里保留原字符串作为结果，只对副本或排序产生的新字符串计算键，空字符串也会自然进入同一个分组。若共有 m 个字符串、每个长度至多为 k，排序键的总时间为 $O(mk\log(k+1))$，键和分组存储最坏为 $O(mk)$；如果只含 26 个小写字母，也可以把排序键换成字符频次数组，将构造键的代价降为线性。

</div>

<div class="callout problem" markdown="1">
### 最长连续序列


<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/longest-consecutive-sequence/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定一个未排序的整数数组 `nums`，找出数字连续的最长序列（不要求序列元素在原数组中连续）的长度。

请你设计并实现时间复杂度为 `O(n)` 的算法解决此问题。

**示例 1：**

```text
输入：nums = [100,4,200,1,3,2]
输出：4
解释：最长数字连续序列是 [1, 2, 3, 4]。它的长度为 4。
```

**示例 2：**

```text
输入：nums = [0,3,7,2,5,8,4,6,0,1]
输出：9
```

**示例 3：**

```text
输入：nums = [1,0,1,2]
输出：3
```

**提示：**

- `0 <= nums.length <= 10⁵`
- `-10⁹ <= nums[i] <= 10⁹`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def longest_consecutive(nums):
    values = set(nums)
    best = 0
    for x in values:
        if x - 1 not in values:       # x 是某段连续序列的起点
            y = x
            while y in values:
                y += 1
            best = max(best, y - x)
    return best
```

```cpp
int longestConsecutive(vector<int>& nums) {
    unordered_set<int> values(nums.begin(), nums.end());
    int best = 0;
    for (int x : values) {
        if (!values.count(x - 1)) {
            int y = x;
            while (values.count(y)) ++y;
            best = max(best, y - x);
        }
    }
    return best;
}
```

</div>

#### 分析

集合先去掉重复值，并提供平均常数时间的成员查询，但只做到这一步还不能保证线性复杂度，因为从连续段中每一个数都向后扩展仍然会反复扫描同一段。代码仅在 x-1 不存在时开始扩展，说明 x 是某段连续序列的最小值；接着依次寻找 x+1、x+2，直到缺失，长度就是 y-x。例如 1、2、3、4 这一段只会从 1 出发扫描一次，2、3、4 都会被起点检查跳过。虽然有嵌套循环，每个不同元素最多参与一次向后扩展和一次起点判断，因此平均时间为 $O(n)$，集合空间为 $O(n)$，空数组会直接返回 0。

---

</div>

## 前缀和与计数

前缀和把“重复累加一段元素”转化为“相减两个已经计算好的结果”：令 $P[i]$ 表示前 $i$ 个元素之和，并约定 $P[0]=0$，那么左闭右开区间 $[l,r)$ 的和就是 $P[r]-P[l]$。当题目从查询区间和变成统计和为 $k$ 的子数组时，可以进一步改写为 $P[l]=P[r]-k$，于是只需在扫描右端点时查询此前出现过多少个所需的前缀和，而不必枚举每个左端点。这个转化不依赖元素非负，因此能处理普通滑动窗口难以处理的负数。前缀思想也不只用于求和：除自身以外的乘积可以拆成左侧前缀积与右侧后缀积，核心都是把重复计算提前汇总，再组合得到当前答案。


<div class="callout problem" markdown="1">


### 和为 K 的子数组

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/subarray-sum-equals-k/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个整数数组 `nums` 和一个整数 `k`，请你统计并返回 *该数组中和为 `k` 的子数组的个数*。

子数组是数组中元素的连续非空序列。

**示例 1：**

```text
输入：nums = [1,1,1], k = 2
输出：2
```

**示例 2：**

```text
输入：nums = [1,2,3], k = 3
输出：2
```

**提示：**

- `1 <= nums.length <= 2 * 10⁴`
- `-1000 <= nums[i] <= 1000`
- `-10⁷ <= k <= 10⁷`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def subarray_sum(nums, k):
    prefix = 0
    count = {0: 1}  # 空前缀和为 0，出现一次
    ans = 0
    for x in nums:
        prefix += x
        ans += count.get(prefix - k, 0)
        count[prefix] = count.get(prefix, 0) + 1
    return ans
```

```cpp
int subarraySum(vector<int>& nums, int k) {
    unordered_map<long long, int> count;
    count[0] = 1;
    long long prefix = 0;
    int ans = 0;
    for (int x : nums) {
        prefix += x;
        if (count.count(prefix - k)) ans += count[prefix - k];
        ++count[prefix];
    }
    return ans;
}
```

</div>

#### 分析

设当前前缀和为 prefix，若某个此前的前缀和为 prefix-k，两个前缀之间的连续子数组之和就恰好为 k，因此 count 记录的必须是每种前缀和出现的次数，而不只是是否出现。每轮先累加这些匹配次数，再记录当前前缀，避免在 k 为 0 时把空区间也算进去；初始化 count[0]=1 则把数组开头之前的空前缀纳入考虑，使从下标 0 开始的合法子数组也能被统计。相同前缀和可能对应多个不同起点，这正是频次而非集合的意义。该方法不依赖元素正负，平均时间和空间均为 $O(n)$，而普通按和大小收缩的滑动窗口在含负数时没有所需的单调性。

</div>

<div class="callout problem" markdown="1">


#### 除了自身以外数组的乘积

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/product-of-array-except-self/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个整数数组 `nums`，返回 数组 `answer`，其中 `answer[i]` 等于 `nums` 中除了 `nums[i]` 之外其余各元素的乘积。

题目数据 **保证** 数组 `nums`之中任意元素的全部前缀元素和后缀的乘积都在 **32 位** 整数范围内。

请 **不要使用除法，**且在 `O(n)` 时间复杂度内完成此题。

**示例 1:**

```text
输入: nums = [1,2,3,4]
输出: [24,12,8,6]
```

**示例 2:**

```text
输入: nums = [-1,1,0,-3,3]
输出: [0,0,9,0,0]
```

**提示：**

- `2 <= nums.length <= 10⁵`
- `-30 <= nums[i] <= 30`
- 输入 **保证** 数组 `answer[i]` 在 **32 位** 整数范围内

**进阶：**你可以在 `O(1)` 的额外空间复杂度内完成这个题目吗？（出于对空间复杂度分析的目的，输出数组 **不被视为** 额外空间。）

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def product_except_self(nums):
    n = len(nums)
    ans = [1] * n
    prefix = 1
    for i in range(n):
        ans[i] = prefix
        prefix *= nums[i]
    suffix = 1
    for i in range(n - 1, -1, -1):
        ans[i] *= suffix
        suffix *= nums[i]
    return ans
```

```cpp
vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(n, 1);
    int prefix = 1;
    for (int i = 0; i < n; ++i) {
        ans[i] = prefix;
        prefix *= nums[i];
    }
    int suffix = 1;
    for (int i = n - 1; i >= 0; --i) {
        ans[i] *= suffix;
        suffix *= nums[i];
    }
    return ans;
}
```

</div>

#### 分析

位置 i 的答案可以拆成它左边所有元素的乘积与右边所有元素的乘积，两部分都不包含 nums[i]。第一遍从左向右扫描，先把当前 prefix 写入 ans[i]，再乘入 nums[i]，保证保存的是严格位于左侧的乘积；第二遍从右向左用同样方式维护 suffix，并直接乘到答案上。两次乘入都放在使用之后，就不会意外包含当前元素。这个拆分不使用除法，因此一个零或多个零都能自然得到正确结果，无须另写特殊分支。总共遍历两次，时间为 $O(n)$，除了返回数组外只使用常数个变量，额外空间为 $O(1)$。

</div>

## 双指针



双指针并不是简单地设置两个下标，而是利用题目的结构，让一次指针移动能够排除一批不可能成为答案的选择。有序数组中，左右端点的和偏小时，固定左端点并继续缩小右端点只会让和更小，因此可以直接舍弃这个左端点；和偏大时则对称地舍弃右端点。容器题虽然没有数值有序性，却能利用短板决定高度这一约束，证明保留短板、移动长板不可能改善当前面积。理解这类算法时，重点是明确两个指针之间还保留哪些候选，以及为什么被移走的位置不值得再考虑；只要每个指针始终单向移动，总移动次数通常就是线性的。


<div class="callout problem" markdown="1">


#### 两数之和 II - 输入有序数组

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个下标从 **1** 开始的整数数组 `numbers`，该数组已按** 非递减顺序排列**。

请你从数组中找出满足相加之和等于目标数 `target` 的 **两个** 数。令这两个数分别是 `numbers[index₁]` 和 `numbers[index₂]`，其中 `1 <= index₁ < index₂ <= numbers.length`。

以长度为 2 的整数数组 `[index₁, index₂]` 的形式返回这两个整数的下标 `index₁` 和 `index₂`。

你可以假设每个输入 **只对应唯一的答案**，而且你 **不可以** 重复使用相同的元素。

你所设计的解决方案必须只使用常数级的额外空间。

**示例 1：**

```text
输入：numbers = [2,7,11,15], target = 9
输出：[1,2]
解释：2 与 7 之和等于目标数 9 。因此 index_1 = 1, index_2 = 2 。返回 [1, 2] 。
```

**示例 2：**

```text
输入：numbers = [2,3,4], target = 6
输出：[1,3]
解释：2 与 4 之和等于目标数 6 。因此 index_1 = 1, index_2 = 3 。返回 [1, 3] 。
```

**示例 3：**

```text
输入：numbers = [-1,0], target = -1
输出：[1,2]
解释：-1 与 0 之和等于目标数 -1 。因此 index_1 = 1, index_2 = 2 。返回 [1, 2] 。
```

**提示：**

- `2 <= numbers.length <= 3 * 10⁴`
- `-1000 <= numbers[i] <= 1000`
- `numbers` 按 **非递减顺序** 排列
- `-1000 <= target <= 1000`
- **仅存在一个有效答案**

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def two_sum_sorted(numbers, target):
    left, right = 0, len(numbers) - 1
    while left < right:
        s = numbers[left] + numbers[right]
        if s == target:
            return [left + 1, right + 1]  # 若题目要求 1-based 下标
        if s < target:
            left += 1
        else:
            right -= 1
    return []
```

```cpp
vector<int> twoSumSorted(vector<int>& numbers, int target) {
    int left = 0, right = (int)numbers.size() - 1;
    while (left < right) {
        int s = numbers[left] + numbers[right];
        if (s == target) return {left + 1, right + 1};
        if (s < target) ++left;
        else --right;
    }
    return {};
}
```

</div>

#### 分析

将左右指针放在有序数组两端后，当前和若小于 target，说明左端元素即使与当前最大的可选右端元素配对也不够，继续保留它并缩小右端只会更小，因此可以安全舍弃左端；当前和过大时，则对称地舍弃右端。每次移动排除的是一个已经证明无法组成答案的位置，而不是凭经验向目标靠近，所以不会遗漏合法解。循环条件 left<right 保证不重复使用同一位置，找到后加一是因为本题要求从 1 开始的下标。两个指针最多合计移动线性次，时间为 $O(n)$，额外空间为 $O(1)$，这个结论依赖输入已经有序。

</div>

<div class="callout problem" markdown="1">


#### 三数之和

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/3sum/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个整数数组 `nums`，判断是否存在三元组 `[nums[i], nums[j], nums[k]]` 满足 `i != j`、`i != k` 且 `j != k`，同时还满足 `nums[i] + nums[j] + nums[k] == 0`。请你返回所有和为 `0` 且不重复的三元组。

**注意：**答案中不可以包含重复的三元组。

**示例 1：**

```text
输入：nums = [-1,0,1,2,-1,-4]
输出：[[-1,-1,2],[-1,0,1]]
解释：
nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0 。
nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0 。
nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0 。
不同的三元组是 [-1,0,1] 和 [-1,-1,2] 。
注意，输出的顺序和三元组的顺序并不重要。
```

**示例 2：**

```text
输入：nums = [0,1,1]
输出：[]
解释：唯一可能的三元组和不为 0 。
```

**示例 3：**

```text
输入：nums = [0,0,0]
输出：[[0,0,0]]
解释：唯一可能的三元组和为 0 。
```

**提示：**

- `3 <= nums.length <= 3000`
- `-10⁵ <= nums[i] <= 10⁵`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def three_sum(nums):
    nums.sort()
    ans, n = [], len(nums)
    for i in range(n - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        left, right = i + 1, n - 1
        while left < right:
            s = nums[i] + nums[left] + nums[right]
            if s == 0:
                ans.append([nums[i], nums[left], nums[right]])
                left += 1
                right -= 1
                while left < right and nums[left] == nums[left - 1]:
                    left += 1
                while left < right and nums[right] == nums[right + 1]:
                    right -= 1
            elif s < 0:
                left += 1
            else:
                right -= 1
    return ans
```

```cpp
vector<vector<int>> threeSum(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> ans;
    int n = nums.size();
    for (int i = 0; i < n - 2; ++i) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            long long s = 1LL * nums[i] + nums[l] + nums[r];
            if (s == 0) {
                ans.push_back({nums[i], nums[l], nums[r]});
                ++l; --r;
                while (l < r && nums[l] == nums[l - 1]) ++l;
                while (l < r && nums[r] == nums[r + 1]) --r;
            } else if (s < 0) ++l;
            else --r;
        }
    }
    return ans;
}
```

</div>

#### 分析

排序后固定第一个数 nums[i]，剩下的问题就是在其右侧寻找和为 -nums[i] 的两个数，可以用首尾双指针一次扫描解决。固定下标始终小于左右指针，天然保证三个位置不同；找到答案后同时向内移动，再跳过相同数值，避免同一组数因重复元素而多次输出。外层也必须跳过重复的固定值，两处去重分别控制不同层次，不能只做其中一处。排序需要 $O(n\log n)$ 时间，随后每个固定值最多扫描一遍剩余区间，总时间为 $O(n^2)$；空间需区分结果与排序开销，双指针本身为 $O(1)$，Python 排序最坏还可能使用 $O(n)$ 临时空间，C++ 常见 sort 实现使用 $O(\log n)$ 栈空间。

</div>

<div class="callout problem" markdown="1">


#### 盛最多水的容器

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/container-with-most-water/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定一个长度为 `n` 的整数数组 `height`。有 `n` 条垂线，第 `i` 条线的两个端点是 `(i, 0)` 和 `(i, height[i])`。

找出其中的两条线，使得它们与 `x` 轴共同构成的容器可以容纳最多的水。

返回容器可以储存的最大水量。

**说明：**你不能倾斜容器。

**示例 1：**

![](https://aliyun-lc-upload.oss-cn-hangzhou.aliyuncs.com/aliyun-lc-upload/uploads/2018/07/25/question_11.jpg)

```text
输入：[1,8,6,2,5,4,8,3,7]
输出：49
解释：图中垂直线代表输入数组 [1,8,6,2,5,4,8,3,7]。在此情况下，容器能够容纳水（表示为蓝色部分）的最大值为 49。
```

**示例 2：**

```text
输入：height = [1,1]
输出：1
```

**提示：**

- `n == height.length`
- `2 <= n <= 10⁵`
- `0 <= height[i] <= 10⁴`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def max_area(height):
    left, right, best = 0, len(height) - 1, 0
    while left < right:
        best = max(best, (right - left) * min(height[left], height[right]))
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return best
```

```cpp
int maxArea(vector<int>& height) {
    int left = 0, right = (int)height.size() - 1, best = 0;
    while (left < right) {
        best = max(best, (right - left) * min(height[left], height[right]));
        if (height[left] < height[right]) ++left;
        else --right;
    }
    return best;
}
```

</div>

#### 分析

任意两条线形成的面积由它们的距离乘以较短线的高度决定。假设左线更短，在保留这条左线的情况下向左移动右端点，宽度一定变小，高度上限又不可能超过左线，因此这些配对都不会比当前面积更好，可以一次排除左端点并继续寻找更高的左线；右线更短时同理。代码在移动前记录当前面积，保证被舍弃端点所对应的最有希望配对已经参与比较，两线一样高时舍弃任意一侧都安全。左右指针持续向内移动，时间为 $O(n)$，额外空间为 $O(1)$，并不需要枚举全部两两组合。

</div>

<div class="callout problem" markdown="1">


#### 接雨水

<p class="problem-source"><span>困难</span><a href="https://leetcode.cn/problems/trapping-rain-water/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定 `n` 个非负整数表示每个宽度为 `1` 的柱子的高度图，计算按此排列的柱子，下雨之后能接多少雨水。

**示例 1：**

![题图](https://assets.leetcode.cn/aliyun-lc-upload/uploads/2018/10/22/rainwatertrap.png)

```text
输入：height = [0,1,0,2,1,0,1,3,2,1,2,1]
输出：6
解释：上面是由数组 [0,1,0,2,1,0,1,3,2,1,2,1] 表示的高度图，在这种情况下，可以接 6 个单位的雨水（蓝色部分表示雨水）。
```

**示例 2：**

```text
输入：height = [4,2,0,3,2,5]
输出：9
```

**提示：**

- `n == height.length`
- `1 <= n <= 2 * 10⁴`
- `0 <= height[i] <= 10⁵`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def trap(height):
    left, right = 0, len(height) - 1
    left_max = right_max = water = 0
    while left < right:
        if height[left] < height[right]:
            left_max = max(left_max, height[left])
            water += left_max - height[left]
            left += 1
        else:
            right_max = max(right_max, height[right])
            water += right_max - height[right]
            right -= 1
    return water
```

```cpp
int trap(vector<int>& height) {
    int l = 0, r = (int)height.size() - 1;
    int leftMax = 0, rightMax = 0, water = 0;
    while (l < r) {
        if (height[l] < height[r]) {
            leftMax = max(leftMax, height[l]);
            water += leftMax - height[l++];
        } else {
            rightMax = max(rightMax, height[r]);
            water += rightMax - height[r--];
        }
    }
    return water;
}
```

</div>

#### 分析

单个位置能接的水等于左右最高边界中较低的一侧减去当前位置高度，因此最直接的做法会预先计算两侧最大值。双指针把这个信息压缩为 left_max 和 right_max，并每次处理当前较低端：若左端更低，右端已经提供足够的围墙，而此前促成左指针推进的右侧围墙又保证历史 left_max 有对应支撑，所以左端水量可以由更新后的 left_max 确定；右端较低时对称处理。水量是在离开该位置前一次性结算的，不会重复统计，当前柱本身又被纳入最大值，因此单次贡献不会为负。每个位置至多处理一次，时间为 $O(n)$，额外空间为 $O(1)$。

---

</div>

## 滑动窗口



滑动窗口把连续子串或子数组看成一个随左右边界移动的区间，并维护它的字符计数、总和或其他状态，而不是每换一个区间就重新计算。右边界向右时加入一个元素，左边界向右时移出一个元素，因此关键在于状态能否增量更新，以及边界移动是否具有可利用的单调性。求最长合法窗口时，通常在加入新元素导致违规后收缩到重新合法；求最短覆盖窗口时，则先扩张到满足要求，再不断收缩尝试得到更短答案。虽然代码可能嵌套两层循环，但两个边界都不回退时，每个元素最多进入和离开窗口一次。要注意，包含负数的区间和问题不一定具有这种单调性，不能仅因题目出现“连续”就机械套用窗口。


<div class="callout problem" markdown="1">


#### 无重复字符的最长子串

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/longest-substring-without-repeating-characters/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定一个字符串 `s`，请你找出其中不含有重复字符的 **最长 子串** 的长度。

**示例 1:**

```text
输入: s = "abcabcbb"
输出: 3
解释: 因为无重复字符的最长子串是 "abc"，所以其长度为 3。注意 "bca" 和 "cab" 也是正确答案。
```

**示例 2:**

```text
输入: s = "bbbbb"
输出: 1
解释: 因为无重复字符的最长子串是 "b"，所以其长度为 1。
```

**示例 3:**

```text
输入: s = "pwwkew"
输出: 3
解释: 因为无重复字符的最长子串是 "wke"，所以其长度为 3。
     请注意，你的答案必须是 子串 的长度，"pwke" 是一个子序列，不是子串。
```

**提示：**

- `0 <= s.length <= 10⁵`
- `s` 由英文字母、数字、符号和空格组成

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def length_of_longest_substring(s):
    last = {}
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best
```

```cpp
int lengthOfLongestSubstring(string s) {
    vector<int> last(256, -1);
    int left = 0, best = 0;
    for (int right = 0; right < (int)s.size(); ++right) {
        unsigned char c = s[right];
        left = max(left, last[c] + 1);
        last[c] = right;
        best = max(best, right - left + 1);
    }
    return best;
}
```

</div>

#### 分析

last 保存每个字符最近出现的位置，left 表示当前无重复窗口的起点。右端加入 ch 时，如果它上次出现的位置仍在窗口内，必须把 left 跳到那个位置之后，才能消除这一次重复；若上次出现早已在窗口外，则不应移动 left，否则像 abba 这样的输入会把左边界错误地退回。更新最近位置后，当前窗口就是以 right 结尾的最长无重复子串，用它更新全局最大长度即可。右端只遍历一次，哈希操作平均为常数时总时间为 $O(n)$，空间为 $O(\min(n,\lvert\Sigma\rvert))$，其中 $\lvert\Sigma\rvert$ 是字符集大小；空字符串保持答案为 0。

</div>

<div class="callout problem" markdown="1">


#### 最小覆盖子串

<p class="problem-source"><span>困难</span><a href="https://leetcode.cn/problems/minimum-window-substring/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定两个字符串 `s` 和 `t`，长度分别是 `m` 和 `n`，返回 s 中的 **最短窗口 子串**，使得该子串包含 `t` 中的每一个字符（**包括重复字符**）。如果没有这样的子串，返回空字符串 `""`。

测试用例保证答案唯一。

**示例 1：**

```text
输入：s = "ADOBECODEBANC", t = "ABC"
输出："BANC"
解释：最小覆盖子串 "BANC" 包含来自字符串 t 的 'A'、'B' 和 'C'。
```

**示例 2：**

```text
输入：s = "a", t = "a"
输出："a"
解释：整个字符串 s 是最小覆盖子串。
```

**示例 3:**

```text
输入: s = "a", t = "aa"
输出: ""
解释: t 中两个字符 'a' 均应包含在 s 的子串中，
因此没有符合条件的子字符串，返回空字符串。
```

**提示：**

- `m == s.length`
- `n == t.length`
- `1 <= m, n <= 10⁵`
- `s` 和 `t` 由英文字母组成

**进阶：**你能设计一个在 `O(m + n)` 时间内解决此问题的算法吗？

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
from collections import Counter

def min_window(s, t):
    if not t or len(t) > len(s):
        return ""
    need = Counter(t)
    missing = len(t)
    left, best_left, best_len = 0, 0, float("inf")
    for right, ch in enumerate(s):
        if need[ch] > 0:
            missing -= 1
        need[ch] -= 1
        while missing == 0:
            if right - left + 1 < best_len:
                best_left, best_len = left, right - left + 1
            old = s[left]
            need[old] += 1
            if need[old] > 0:
                missing += 1
            left += 1
    return "" if best_len == float("inf") else s[best_left:best_left + best_len]
```

```cpp
string minWindow(string s, string t) {
    if (t.empty() || t.size() > s.size()) return "";
    vector<int> need(128, 0);
    for (char c : t) ++need[(unsigned char)c];
    int missing = t.size(), left = 0, bestLeft = 0, bestLen = INT_MAX;
    for (int right = 0; right < (int)s.size(); ++right) {
        unsigned char c = s[right];
        if (need[c] > 0) --missing;
        --need[c];
        while (missing == 0) {
            if (right - left + 1 < bestLen) {
                bestLen = right - left + 1;
                bestLeft = left;
            }
            unsigned char old = s[left++];
            ++need[old];
            if (need[old] > 0) ++missing;
        }
    }
    return bestLen == INT_MAX ? "" : s.substr(bestLeft, bestLen);
}
```

</div>

#### 分析

need[ch] 表示目标还缺少多少个字符 ch，missing 则统计仍缺少的字符总数，而不是字符种类数，因此目标中的重复字符也能正确处理。右端加入字符时，只有原来确实短缺才减少 missing，但无论是否短缺都要减少 need，使负值保留“已经多出来多少个”的信息。当 missing 为 0 时，窗口覆盖了目标，先记录答案，再不断移出左端尝试缩短，直到移出某个必需字符使覆盖失效。左右边界都只向右移动，时间为 $O(\lvert s\rvert+\lvert t\rvert)$；Python 版本可能为源串中的额外字符创建计数字典项，空间受两串出现的字符种类数限制，C++ 的固定数组则使用常数空间，但依赖其 ASCII 字符集假设。

</div>

<div class="callout problem" markdown="1">


**模板任务**：给定整数数组 nums 和窗口长度 k，求所有长度恰为 k 的连续子数组中最大的元素和。约定 1 ≤ k ≤ 数组长度，数组可以含负数。

**示例**：nums = [-3, 4, 2, -1]，k = 2 → 6。

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def max_fixed_window_sum(nums, k):
    window_sum = sum(nums[:k])
    best = window_sum
    for right in range(k, len(nums)):
        window_sum += nums[right] - nums[right - k]
        best = max(best, window_sum)
    return best
```

```cpp
int maxFixedWindowSum(vector<int>& nums, int k) {
    int windowSum = accumulate(nums.begin(), nums.begin() + k, 0);
    int best = windowSum;
    for (int right = k; right < (int)nums.size(); ++right) {
        windowSum += nums[right] - nums[right - k];
        best = max(best, windowSum);
    }
    return best;
}
```

</div>

#### 分析

固定窗口长度为 k 后，相邻两个窗口只有一个元素移出、一个元素移入，因此可以先计算首个窗口的和，之后每次用新元素减旧元素更新，而不必重新累加 k 项。更新后的 window_sum 始终表示以 right 结尾、长度恰好为 k 的区间，best 则记录此前所有完整窗口的最大和，所以即使全部元素为负也不会被错误的零初值干扰。模板要求 $1\le k\le n$，若作为通用函数使用，应在外部处理不合法的窗口长度。时间为 $O(n)$；滚动更新本身只需 $O(1)$ 空间，不过当前 Python 的 nums[:k] 会暂时创建长度为 k 的切片，实际峰值额外空间为 $O(k)$，C++ 版本为 $O(1)$。

</div>

## 矩阵与原地操作



矩阵题可以先区分两件事：元素最终应该映射到哪里，以及遍历过程中哪些位置已经处理完。旋转矩阵属于坐标变换，可以把顺时针旋转拆成转置和逐行反转，使每一步都只交换现有元素，从而满足原地修改的要求；螺旋遍历则更适合把尚未访问的区域表示为四条边界，每走完一条边就将对应边界向内推进。两者都应先在小矩阵上写出坐标关系，再确认单行、单列和中间剩余一个元素时是否仍然正确。所谓原地不是不能使用任何变量，而是不另建与矩阵规模相当的存储空间；用于返回遍历结果的数组则应与算法的辅助空间分开讨论。


<div class="callout problem" markdown="1">


#### 旋转图像

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/rotate-image/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定一个 *n* × *n* 的二维矩阵 `matrix` 表示一个图像。请你将图像顺时针旋转 90 度。

你必须在**[原地](https://baike.baidu.com/item/%E5%8E%9F%E5%9C%B0%E7%AE%97%E6%B3%95)** 旋转图像，这意味着你需要直接修改输入的二维矩阵。**请不要** 使用另一个矩阵来旋转图像。

**示例 1：**

![](https://assets.leetcode.com/uploads/2020/08/28/mat1.jpg)

```text
输入：matrix = [[1,2,3],[4,5,6],[7,8,9]]
输出：[[7,4,1],[8,5,2],[9,6,3]]
```

**示例 2：**

![](https://assets.leetcode.com/uploads/2020/08/28/mat2.jpg)

```text
输入：matrix = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]
输出：[[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]
```

**提示：**

- `n == matrix.length == matrix[i].length`
- `1 <= n <= 20`
- `-1000 <= matrix[i][j] <= 1000`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def rotate(matrix):
    n = len(matrix)
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    for row in matrix:
        row.reverse()
```

```cpp
void rotate(vector<vector<int>>& matrix) {
    int n = matrix.size();
    for (int i = 0; i < n; ++i)
        for (int j = i + 1; j < n; ++j)
            swap(matrix[i][j], matrix[j][i]);
    for (auto& row : matrix) reverse(row.begin(), row.end());
}
```

</div>

#### 分析

顺时针旋转应把原坐标 (i,j) 送到 (j,n-1-i)，代码先转置得到 (j,i)，再将每一行反转，恰好完成第二个坐标的变换。转置只遍历主对角线上方，即 j 从 i+1 开始，确保一对对称元素只交换一次；若把整张矩阵全部对称交换一遍，已经完成的交换又会被撤销。随后逐行反转，矩阵仍然使用原来的存储，因此满足不能另建矩阵的要求。这一分解依赖输入是正方形，不能直接原地套到任意长方形上。两部分各处理平方量级的元素，时间为 $O(n^2)$，额外空间为 $O(1)$。

</div>

<div class="callout problem" markdown="1">


#### 螺旋矩阵

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/spiral-matrix/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个 `m` 行 `n` 列的矩阵 `matrix`，请按照 **顺时针螺旋顺序**，返回矩阵中的所有元素。

**示例 1：**

![](https://assets.leetcode.com/uploads/2020/11/13/spiral1.jpg)

```text
输入：matrix = [[1,2,3],[4,5,6],[7,8,9]]
输出：[1,2,3,6,9,8,7,4,5]
```

**示例 2：**

![](https://assets.leetcode.com/uploads/2020/11/13/spiral.jpg)

```text
输入：matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]
输出：[1,2,3,4,8,12,11,10,9,5,6,7]
```

**提示：**

- `m == matrix.length`
- `n == matrix[i].length`
- `1 <= m, n <= 10`
- `-100 <= matrix[i][j] <= 100`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def spiral_order(matrix):
    if not matrix or not matrix[0]:
        return []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    ans = []
    while top <= bottom and left <= right:
        for j in range(left, right + 1):
            ans.append(matrix[top][j])
        top += 1
        for i in range(top, bottom + 1):
            ans.append(matrix[i][right])
        right -= 1
        if top <= bottom:
            for j in range(right, left - 1, -1):
                ans.append(matrix[bottom][j])
            bottom -= 1
        if left <= right:
            for i in range(bottom, top - 1, -1):
                ans.append(matrix[i][left])
            left += 1
    return ans
```

```cpp
vector<int> spiralOrder(vector<vector<int>>& matrix) {
    if (matrix.empty() || matrix[0].empty()) return {};
    int top = 0, bottom = matrix.size() - 1;
    int left = 0, right = matrix[0].size() - 1;
    vector<int> ans;
    while (top <= bottom && left <= right) {
        for (int j = left; j <= right; ++j) ans.push_back(matrix[top][j]);
        ++top;
        for (int i = top; i <= bottom; ++i) ans.push_back(matrix[i][right]);
        --right;
        if (top <= bottom) {
            for (int j = right; j >= left; --j) ans.push_back(matrix[bottom][j]);
            --bottom;
        }
        if (left <= right) {
            for (int i = bottom; i >= top; --i) ans.push_back(matrix[i][left]);
            ++left;
        }
    }
    return ans;
}
```

</div>

#### 分析

四个边界 top、bottom、left、right 共同描述尚未访问的矩形区域，每轮依次走上边、右边、下边和左边，完成一条边就把对应边界向内收缩。这里的关键不是记住四段循环，而是每走一步都维护“边界内才是未访问区域”的不变量。尤其走完上边和右边后，区域可能已经没有剩余行或列，所以遍历下边与左边之前要重新判断，否则单行、单列或最内层元素会被重复加入。每个元素恰好输出一次，m 行 n 列矩阵的时间为 $O(mn)$，除输出数组外只维护四个边界，额外空间为 $O(1)$，空矩阵由开头的判断直接处理。

---

</div>

## 栈、单调栈与单调队列



栈和队列可以理解为保存“暂时还不能确定答案的候选”。普通栈利用后进先出的顺序处理最近尚未匹配的对象，单调栈则进一步要求候选值保持单调，使新元素到来时能够一次解决栈顶一批元素的下一个更大值或边界。单调队列还需要支持窗口过期：队首移除已经离开窗口的下标，队尾移除被新元素全面优于的候选，留下的队首就是当前最优值。这里删除元素的依据不是它当前较差这么简单，而是它以后也不可能胜过新候选。分析复杂度时应统计每个下标一生中入栈、出栈或进出队列的次数，而不是把嵌套的 while 循环直接判成平方复杂度。


<div class="callout problem" markdown="1">


#### 每日温度

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/daily-temperatures/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定一个整数数组 `temperatures`，表示每天的温度，返回一个数组 `answer`，其中 `answer[i]` 是指对于第 `i` 天，下一个更高温度出现在几天后。如果气温在这之后都不会升高，请在该位置用 `0` 来代替。

**示例 1:**

```text
输入: temperatures = [73,74,75,71,69,72,76,73]
输出: [1,1,4,2,1,1,0,0]
```

**示例 2:**

```text
输入: temperatures = [30,40,50,60]
输出: [1,1,1,0]
```

**示例 3:**

```text
输入: temperatures = [30,60,90]
输出: [1,1,0]
```

**提示：**

- `1 <= temperatures.length <= 10⁵`
- `30 <= temperatures[i] <= 100`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def daily_temperatures(temperatures):
    ans = [0] * len(temperatures)
    stack = []
    for i, temp in enumerate(temperatures):
        while stack and temperatures[stack[-1]] < temp:
            j = stack.pop()
            ans[j] = i - j
        stack.append(i)
    return ans
```

```cpp
vector<int> dailyTemperatures(vector<int>& temperatures) {
    int n = temperatures.size();
    vector<int> ans(n, 0), st;
    for (int i = 0; i < n; ++i) {
        while (!st.empty() && temperatures[st.back()] < temperatures[i]) {
            int j = st.back(); st.pop_back();
            ans[j] = i - j;
        }
        st.push_back(i);
    }
    return ans;
}
```

</div>

#### 分析

栈中保存尚未找到更暖一天的下标，对应温度从栈底到栈顶单调不增。遇到新温度 temp 时，只要它严格高于栈顶温度，就说明栈顶这一天终于遇到了第一个更暖日，因为它入栈以后此前所有天都不足以让它弹出；因此答案直接是当前下标与弹出下标之差。同一新温度可能一次解决多个较冷日，但相同温度不能算更暖，必须保留。遍历结束仍在栈中的位置没有后续更暖日，保留初始化的 0 即可。每个下标只入栈一次、出栈至多一次，总时间为 $O(n)$，除答案外栈空间为 $O(n)$。

</div>

<div class="callout problem" markdown="1">


#### 柱状图中最大的矩形

<p class="problem-source"><span>困难</span><a href="https://leetcode.cn/problems/largest-rectangle-in-histogram/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定 *n* 个非负整数，用来表示柱状图中各个柱子的高度。每个柱子彼此相邻，且宽度为 1。

求在该柱状图中，能够勾勒出来的矩形的最大面积。

**示例 1:**

![题图](https://assets.leetcode.com/uploads/2021/01/04/histogram.jpg)

```text
输入：heights = [2,1,5,6,2,3]
输出：10
解释：最大的矩形为图中红色区域，面积为 10
```

**示例 2：**

![题图](https://assets.leetcode.com/uploads/2021/01/04/histogram-1.jpg)

```text
输入： heights = [2,4]
输出： 4
```

**提示：**

- `1 <= heights.length <=10⁵`
- `0 <= heights[i] <= 10⁴`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def largest_rectangle_area(heights):
    arr = heights + [0]  # 末尾哨兵，清空栈
    stack = []
    best = 0
    for i, h in enumerate(arr):
        while stack and arr[stack[-1]] > h:
            height = arr[stack.pop()]
            left_smaller = stack[-1] if stack else -1
            width = i - left_smaller - 1
            best = max(best, height * width)
        stack.append(i)
    return best
```

```cpp
int largestRectangleArea(vector<int>& heights) {
    int n = heights.size(), best = 0;
    vector<int> st;
    for (int i = 0; i <= n; ++i) {
        int h = (i == n ? 0 : heights[i]);
        while (!st.empty() && heights[st.back()] > h) {
            int height = heights[st.back()];
            st.pop_back();
            int leftSmaller = st.empty() ? -1 : st.back();
            int width = i - leftSmaller - 1;
            best = max(best, height * width);
        }
        if (i < n) st.push_back(i);
    }
    return best;
}
```

</div>

#### 分析

以某根柱子的高度作为矩形高度时，最宽范围由两侧阻止它继续扩展的较矮边界决定。栈保持柱高非递减，遇到更矮的新柱时，被弹出的柱子已经确定不能越过当前下标；弹栈后新的栈顶提供左侧阻挡边界，因此宽度为 i-left_smaller-1。有相等高度时，当前写法允许它们留在栈中，较右的等高柱可能先计算较窄范围，但较左的等高柱最终会覆盖可行的更宽范围，所以最大值不会遗漏。末尾高度为 0 的哨兵用于结算剩余正高度柱子，C++ 仅触发结算而不保存越界哨兵下标。每个下标进出一次，时间和辅助空间均为 $O(n)$。

</div>

<div class="callout problem" markdown="1">


#### 滑动窗口最大值

<p class="problem-source"><span>困难</span><a href="https://leetcode.cn/problems/sliding-window-maximum/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个整数数组 `nums`，有一个大小为 `k` 的滑动窗口从数组的最左侧移动到数组的最右侧。你只可以看到在滑动窗口内的 `k` 个数字。滑动窗口每次只向右移动一位。

返回 *滑动窗口中的最大值*。

**示例 1：**

```text
输入：nums = [1,3,-1,-3,5,3,6,7], k = 3
输出：[3,3,5,5,6,7]
解释：
滑动窗口的位置                最大值
---------------               -----
[1  3  -1] -3  5  3  6  7       3
 1 [3  -1  -3] 5  3  6  7       3
 1  3 [-1  -3  5] 3  6  7       5
 1  3  -1 [-3  5  3] 6  7       5
 1  3  -1  -3 [5  3  6] 7       6
 1  3  -1  -3  5 [3  6  7]      7
```

**示例 2：**

```text
输入：nums = [1], k = 1
输出：[1]
```

**提示：**

- `1 <= nums.length <= 10⁵`
- `-10⁴ <= nums[i] <= 10⁴`
- `1 <= k <= nums.length`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
from collections import deque

def max_sliding_window(nums, k):
    q = deque()  # 存下标，对应值从队首到队尾递减
    ans = []
    for i, x in enumerate(nums):
        while q and q[0] <= i - k:
            q.popleft()
        while q and nums[q[-1]] <= x:
            q.pop()
        q.append(i)
        if i >= k - 1:
            ans.append(nums[q[0]])
    return ans
```

```cpp
vector<int> maxSlidingWindow(vector<int>& nums, int k) {
    deque<int> q;
    vector<int> ans;
    for (int i = 0; i < (int)nums.size(); ++i) {
        while (!q.empty() && q.front() <= i - k) q.pop_front();
        while (!q.empty() && nums[q.back()] <= nums[i]) q.pop_back();
        q.push_back(i);
        if (i >= k - 1) ans.push_back(nums[q.front()]);
    }
    return ans;
}
```

</div>

#### 分析

队列保存的不是窗口里所有数，而是仍有可能成为最大值的下标，其对应数值从队首到队尾严格递减。新值 x 加入前，先从队首删除已经越过窗口左边界的下标，再从队尾删除不大于 x 的旧值：这些旧值既不比 x 大，又比 x 更早过期，因此无论接下来窗口怎么移动，都不值得继续保留。新下标入队后，队首就是当前窗口最大值，只有窗口长度达到 k 时才输出。每个下标至多入队、出队一次，时间为 $O(n)$，除输出外队列空间为 $O(k)$；必须存下标，才能同时完成大小比较与过期判断。

</div>

## 二分查找



二分查找依赖的本质是单调的判定，而不仅仅是数组已经排好序：如果某个位置之前都不满足条件、从某个位置开始都满足条件，就可以反复判断中点并舍弃一半范围。实现前应把目标说清楚，例如寻找第一个不小于目标值的位置，而不是模糊地说“找目标”，再为左右边界规定一致的含义。以左闭右开区间为例，中点小于目标时可以排除中点及其左侧，否则仍要保留中点作为答案候选。对答案二分则把位置换成容量、速度或天数，用一个可行性函数判断候选答案，先证明可行性随答案单调变化，再讨论二分范围和无解情况。


<div class="callout problem" markdown="1">


#### 搜索插入位置

<p class="problem-source"><span>简单</span><a href="https://leetcode.cn/problems/search-insert-position/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定一个排序数组和一个目标值，在数组中找到目标值，并返回其索引。如果目标值不存在于数组中，返回它将会被按顺序插入的位置。

请必须使用时间复杂度为 `O(log n)` 的算法。

**示例 1:**

```text
输入: nums = [1,3,5,6], target = 5
输出: 2
```

**示例 2:**

```text
输入: nums = [1,3,5,6], target = 2
输出: 1
```

**示例 3:**

```text
输入: nums = [1,3,5,6], target = 7
输出: 4
```

**提示:**

- `1 <= nums.length <= 10⁴`
- `-10⁴ <= nums[i] <= 10⁴`
- `nums` 为 **无重复元素** 的 **升序** 排列数组
- `-10⁴ <= target <= 10⁴`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def lower_bound(nums, target):
    left, right = 0, len(nums)  # 搜索区间 [left, right)
    while left < right:
        mid = left + (right - left) // 2
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid
    return left  # 第一个 >= target 的位置，也可能等于 len(nums)
```

```cpp
int lowerBound(vector<int>& nums, int target) {
    int left = 0, right = nums.size(); // [left, right)
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] < target) left = mid + 1;
        else right = mid;
    }
    return left;
}
```

</div>

#### 分析

这个模板寻找的不是任意一个等于 target 的位置，而是第一个满足 nums[i]>=target 的位置。可以把 left 左边看成已经确认小于 target 的部分，把 right 及其右侧看成已经确认不小于 target 的部分，尚未分类的区间是 [left,right)。若中点偏小，就连同它一起排除并令 left=mid+1；否则中点可能正是第一个可行位置，必须用 right=mid 保留这条边界，不能减一。区间长度每轮严格缩小，最终 left==right 即分类分界点；若所有元素都偏小，返回 n，表示不存在实际元素而不是可以直接访问 nums[n]。时间为 $O(\log(n+1))$，空间为 $O(1)$，空数组也会返回 0。

</div>

<div class="callout problem" markdown="1">


#### 搜索旋转排序数组

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/search-in-rotated-sorted-array/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

整数数组 `nums` 按升序排列，数组中的值 **互不相同**。

在传递给函数之前，`nums` 在预先未知的某个下标 `k`（`0 <= k < nums.length`）上进行了 **向左旋转**，使数组变为 `[nums[k], nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]]`（下标 **从 0 开始** 计数）。例如， `[0,1,2,4,5,6,7]` 下标 `3` 上向左旋转后可能变为 `[4,5,6,7,0,1,2]`。

给你 **旋转后** 的数组 `nums` 和一个整数 `target`，如果 `nums` 中存在这个目标值 `target`，则返回它的下标，否则返回 `-1`。

你必须设计一个时间复杂度为 `O(log n)` 的算法解决此问题。

**示例 1：**

```text
输入：nums = [4,5,6,7,0,1,2], target = 0
输出：4
```

**示例 2：**

```text
输入：nums = [4,5,6,7,0,1,2], target = 3
输出：-1
```

**示例 3：**

```text
输入：nums = [1], target = 0
输出：-1
```

**提示：**

- `1 <= nums.length <= 5000`
- `-10⁴ <= nums[i] <= 10⁴`
- `nums` 中的每个值都 **独一无二**
- 题目数据保证 `nums` 在预先未知的某个下标上进行了旋转
- `-10⁴ <= target <= 10⁴`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def search_rotated(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid
        if nums[left] <= nums[mid]:  # 左半段有序
            if nums[left] <= target < nums[mid]:
                right = mid - 1
            else:
                left = mid + 1
        else:  # 右半段有序
            if nums[mid] < target <= nums[right]:
                left = mid + 1
            else:
                right = mid - 1
    return -1
```

```cpp
int search(vector<int>& nums, int target) {
    int left = 0, right = (int)nums.size() - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[left] <= nums[mid]) {
            if (nums[left] <= target && target < nums[mid]) right = mid - 1;
            else left = mid + 1;
        } else {
            if (nums[mid] < target && target <= nums[right]) left = mid + 1;
            else right = mid - 1;
        }
    }
    return -1;
}
```

</div>

#### 分析

旋转后的数组整体不再有序，但在元素互不相同的前提下，以 mid 划分后至少有一半仍然有序。代码先直接判断中点是否命中，再比较 nums[left] 与 nums[mid] 确认左半段是否有序；若有序，就用它的首尾值判断 target 是否落在其中，否则只能去另一半。右半段有序时完全对称，边界中的严格与非严格比较则对应中点已经检查过、端点仍可能是答案这一事实。每轮排除一半区间，时间为 $O(\log n)$，空间为 $O(1)$；如果允许大量重复值，可能无法凭端点判断哪半边有序，需要额外处理，最坏会退化为线性。

</div>

<div class="callout problem" markdown="1">


以"最小速度 K，使得能在规定时间内完成"为例，`can(k)` 随 k 增大从 False
变为 True。

**模板任务**：在整数闭区间 [left, right] 中寻找第一个满足 can(x) 的值。要求 can 的结果随 x 增大只能从 False 变为 True，且初始 right 必须可行；若不能保证存在可行值，调用前需要另行处理无解情况。

**示例**：区间 [1, 10]，can(x) 表示 x ≥ 6 → 6。

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def first_true(left, right, can):
    while left < right:
        mid = left + (right - left) // 2
        if can(mid):
            right = mid
        else:
            left = mid + 1
    return left
```

```cpp
template <class Predicate>
int firstTrue(int left, int right, Predicate can) {
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (can(mid)) right = mid;
        else left = mid + 1;
    }
    return left;
}
```

</div>

#### 分析

先把候选答案转换为真假判定 can(x)，并证明它在给定范围内呈现“先假后真”的单调形态，模板才是在寻找第一个真值。例如容量越大越容易在规定天数内运输完，就可以二分最小可行容量，而不是直接构造所有运输方案。中点可行时保留它并继续向左寻找更小答案，中点不可行时则把它及其左侧全部排除。调用者必须保证闭区间 [left,right] 中存在可行值，通常以一个已知可行的上界初始化，否则模板仍会返回右边界，却无法表示无解。若范围宽度为 R、一次判定成本为 T，时间为 $O(T\log(R+1))$，二分本身额外空间为 $O(1)$，还需另计判定函数的开销。

---

</div>

## 链表



链表节点通过 next 连接，不能像数组那样按下标直接定位，因此解题重点往往不是数值计算，而是如何在不丢失剩余链条的前提下调整连接关系。修改当前节点的 next 之前，应先保存原来的后继；需要统一处理头节点变化时，可以在前面加一个虚拟头节点，让删除首节点和删除中间节点使用相同逻辑。快慢指针则利用不同速度或固定间隔，把判断环、寻找中点和定位倒数节点转化为一次遍历。Python 中变量保存节点对象的引用，C++ 中通常使用节点指针，两者都应区分“移动变量使其指向另一个节点”和“修改节点的 next 改变链表结构”，前者并不会自动改变原有连接。


<div class="callout problem" markdown="1">


#### 反转链表

<p class="problem-source"><span>简单</span><a href="https://leetcode.cn/problems/reverse-linked-list/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你单链表的头节点 `head`，请你反转链表，并返回反转后的链表。

**示例 1：**

![](https://assets.leetcode.com/uploads/2021/02/19/rev1ex1.jpg)

```text
输入：head = [1,2,3,4,5]
输出：[5,4,3,2,1]
```

**示例 2：**

![](https://assets.leetcode.com/uploads/2021/02/19/rev1ex2.jpg)

```text
输入：head = [1,2]
输出：[2,1]
```

**示例 3：**

```text
输入：head = []
输出：[]
```

**提示：**

- 链表中节点的数目范围是 `[0, 5000]`
- `-5000 <= Node.val <= 5000`

**进阶：**链表可以选用迭代或递归方式完成反转。你能否用两种方法解决这道题？

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def reverse_list(head):
    prev = None
    cur = head
    while cur:
        nxt = cur.next       # 先保存后继
        cur.next = prev      # 反转当前指针
        prev = cur
        cur = nxt
    return prev
```

```cpp
ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* cur = head;
    while (cur) {
        ListNode* nxt = cur->next;
        cur->next = prev;
        prev = cur;
        cur = nxt;
    }
    return prev;
}
```

</div>

#### 分析

prev 表示已经反转好的链表头，cur 表示尚未处理部分的第一个节点，两个部分在每轮开始时覆盖所有原节点。由于接下来要把 cur.next 改成 prev，必须先用 nxt 保存原来的后继，否则剩余链表的入口会丢失；改好连接后，再把 prev 和 cur 同时向前推进，就把一个节点从未处理部分移到了已反转部分。循环结束时 cur 为空，prev 就是完整反转后的新头，不能再返回原来的 head。空链表和单节点链表都能按同一逻辑处理，时间为 $O(n)$，额外空间为 $O(1)$；修改的是节点之间的连接，而不是复制节点或反转节点值。

</div>

<div class="callout problem" markdown="1">


#### 环形链表

<p class="problem-source"><span>简单</span><a href="https://leetcode.cn/problems/linked-list-cycle/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个链表的头节点 `head`，判断链表中是否有环。

如果链表中有某个节点，可以通过连续跟踪 `next` 指针再次到达，则链表中存在环。 为了表示给定链表中的环，评测系统内部使用整数 `pos` 来表示链表尾连接到链表中的位置（索引从 0 开始）。**注意：`pos` 不作为参数进行传递**。仅仅是为了标识链表的实际情况。

*如果链表中存在环*，则返回 `true`。 否则，返回 `false`。

**示例 1：**

![](https://assets.leetcode.cn/aliyun-lc-upload/uploads/2018/12/07/circularlinkedlist.png)

```text
输入：head = [3,2,0,-4], pos = 1
输出：true
解释：链表中有一个环，其尾部连接到第二个节点。
```

**示例 2：**

![](https://assets.leetcode.cn/aliyun-lc-upload/uploads/2018/12/07/circularlinkedlist_test2.png)

```text
输入：head = [1,2], pos = 0
输出：true
解释：链表中有一个环，其尾部连接到第一个节点。
```

**示例 3：**

![](https://assets.leetcode.cn/aliyun-lc-upload/uploads/2018/12/07/circularlinkedlist_test3.png)

```text
输入：head = [1], pos = -1
输出：false
解释：链表中没有环。
```

**提示：**

- 链表中节点的数目范围是 `[0, 10⁴]`
- `-10⁵ <= Node.val <= 10⁵`
- `pos` 为 `-1` 或者链表中的一个 **有效索引**。

**进阶：**你能用 `O(1)`（即，常量）内存解决此问题吗？

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
```

```cpp
bool hasCycle(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}
```

</div>

#### 分析

慢指针每次走一步，快指针每次走两步；如果链表无环，快指针最终会先到达空位置，因此必须在访问 fast.next.next 前同时检查 fast 和 fast.next。若存在环，两者最终都会进入同一个环，快指针相对慢指针每轮多走一步，相对位置会按环长不断循环，所以最多再经过一圈量级的追赶就会相遇。比较的应是两个指针是否指向同一个节点，而不是节点值是否相等，因为不同节点完全可能保存相同数值。该方法只判断环是否存在，不直接给出入环点；总时间为 $O(n)$，仅保留两个节点引用或指针，额外空间为 $O(1)$。

</div>

<div class="callout problem" markdown="1">


#### 删除链表的倒数第 N 个结点

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/remove-nth-node-from-end-of-list/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个链表，删除链表的倒数第 `n` 个结点，并且返回链表的头结点。

**示例 1：**

![](https://assets.leetcode.com/uploads/2020/10/03/remove_ex1.jpg)

```text
输入：head = [1,2,3,4,5], n = 2
输出：[1,2,3,5]
```

**示例 2：**

```text
输入：head = [1], n = 1
输出：[]
```

**示例 3：**

```text
输入：head = [1,2], n = 1
输出：[1]
```

**提示：**

- 链表中结点的数目为 `sz`
- `1 <= sz <= 30`
- `0 <= Node.val <= 100`
- `1 <= n <= sz`

**进阶：**你能尝试使用一趟扫描实现吗？

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def remove_nth_from_end(head, n):
    dummy = ListNode(0, head)
    fast = slow = dummy
    for _ in range(n):
        fast = fast.next
    while fast.next:
        fast = fast.next
        slow = slow.next
    slow.next = slow.next.next
    return dummy.next
```

```cpp
ListNode* removeNthFromEnd(ListNode* head, int n) {
    ListNode dummy(0, head);
    ListNode* fast = &dummy;
    ListNode* slow = &dummy;
    for (int i = 0; i < n; ++i) fast = fast->next;
    while (fast->next) {
        fast = fast->next;
        slow = slow->next;
    }
    slow->next = slow->next->next;
    return dummy.next;
}
```

</div>

#### 分析

虚拟头节点把原头节点也变成某个节点的后继，因此删除头部时不再需要单独分支。fast 和 slow 都从 dummy 出发，先让 fast 前进 n 步，随后保持这个间隔同步移动；当 fast 停在最后一个节点时，slow 恰好停在倒数第 n 个节点的前驱，于是修改 slow.next 就可以跳过目标节点。循环判断是 fast.next 而不是 fast，因为本题需要定位的是待删节点的前驱。模板依赖 n 合法，即 $1\le n\le$ 链表长度；通用函数若不保证这一条件，应在前移时检查。时间为 $O(L)$，L 为链表长度，额外空间为 $O(1)$；C++ 还应依据节点所有权约定决定是否释放被移除节点。

</div>

<div class="callout problem" markdown="1">


#### 合并两个有序链表

<p class="problem-source"><span>简单</span><a href="https://leetcode.cn/problems/merge-two-sorted-lists/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

将两个升序链表合并为一个新的 **升序** 链表并返回。新链表是通过拼接给定的两个链表的所有节点组成的。

**示例 1：**

![](https://assets.leetcode.com/uploads/2020/10/03/merge_ex1.jpg)

```text
输入：l1 = [1,2,4], l2 = [1,3,4]
输出：[1,1,2,3,4,4]
```

**示例 2：**

```text
输入：l1 = [], l2 = []
输出：[]
```

**示例 3：**

```text
输入：l1 = [], l2 = [0]
输出：[0]
```

**提示：**

- 两个链表的节点数目范围是 `[0, 50]`
- `-100 <= Node.val <= 100`
- `l1` 和 `l2` 均按 **非递减顺序** 排列

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def merge_two_lists(list1, list2):
    dummy = ListNode()
    cur = dummy
    while list1 and list2:
        if list1.val <= list2.val:
            cur.next, list1 = list1, list1.next
        else:
            cur.next, list2 = list2, list2.next
        cur = cur.next
    cur.next = list1 or list2
    return dummy.next
```

```cpp
ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
    ListNode dummy;
    ListNode* cur = &dummy;
    while (list1 && list2) {
        if (list1->val <= list2->val) {
            cur->next = list1;
            list1 = list1->next;
        } else {
            cur->next = list2;
            list2 = list2->next;
        }
        cur = cur->next;
    }
    cur->next = list1 ? list1 : list2;
    return dummy.next;
}
```

</div>

#### 分析

两个输入链表各自有序，因此未处理部分的最小节点一定是两个当前头节点之一。每轮把较小节点接到结果尾部，再只推进它所在链表的头指针，就能维持“已连接部分有序，且不大于剩余节点”的不变量。某条链表耗尽后，另一条剩余部分本来就有序，可以整体接上，不必逐节点比较；dummy 只用于统一初始化结果头部，最终返回 dummy.next。这个写法复用已有节点并改变 next 连接，不是创建一条完全独立的拷贝链表，因此调用者不能再假设原来的连接结构保持不变。两链表长度为 m、n 时，时间为 $O(m+n)$，额外空间为 $O(1)$。

</div>

## 二叉树与二叉搜索树



二叉树的递归结构意味着，一个节点的问题通常可以交给左右子树求解，再由当前节点组合结果。前序遍历先处理当前节点，适合记录从根向下的访问顺序；中序遍历在左右子树之间处理节点，能利用二叉搜索树的有序性；后序遍历最后处理节点，适合先收集子树深度等信息再向上传递。写递归前最重要的是定义函数返回什么，以及空节点返回什么，避免把“当前子树向父节点提供的信息”和“整棵树的最终答案”混为一谈。层序遍历则用队列按距离根节点的层数推进。涉及搜索树时还要记住，大小约束来自整条祖先路径，而不只是当前节点的两个孩子。


<div class="callout problem" markdown="1">


**附件未包含该题原文，以下为题意说明。**

**题面（概述）**：给定二叉树根节点，按根节点、左子树、右子树的顺序返回节点值列表；空树返回空列表。

**示例**：root = [1, 2, 3] → [1, 2, 3]。

[LeetCode 144 原题](https://leetcode.com/problems/binary-tree-preorder-traversal/)

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def preorder(root):
    ans = []
    def dfs(node):
        if not node:
            return
        ans.append(node.val)
        dfs(node.left)
        dfs(node.right)
    dfs(root)
    return ans
```

```cpp
vector<int> preorderTraversal(TreeNode* root) {
    vector<int> ans;
    function<void(TreeNode*)> dfs = [&](TreeNode* node) {
        if (!node) return;
        ans.push_back(node->val);
        dfs(node->left);
        dfs(node->right);
    };
    dfs(root);
    return ans;
}
```

</div>

#### 分析

前序遍历要求先访问当前节点，再遍历左子树，最后遍历右子树，因此递归函数一进入非空节点就先把它的值加入答案，然后按左右顺序递归。空节点直接返回，让叶子节点的两个空孩子自然结束，不必再单独判断叶子。可以把递归调用理解为系统替我们记住“当前节点的左边处理完以后还要回来处理右边”，这正是递归栈的作用。每个节点访问一次，时间为 $O(n)$；除结果数组外，调用栈空间为 $O(h)$，其中 h 是树高，平衡树为对数级、退化链状树为线性级。Python 在很深的树上可能超过递归深度限制，届时可改为显式栈迭代。

</div>

<div class="callout problem" markdown="1">


#### 二叉树的层序遍历

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/binary-tree-level-order-traversal/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你二叉树的根节点 `root`，返回其节点值的 **层序遍历**。 （即逐层地，从左到右访问所有节点）。

**示例 1：**

![](https://assets.leetcode.com/uploads/2021/02/19/tree1.jpg)

```text
输入：root = [3,9,20,null,null,15,7]
输出：[[3],[9,20],[15,7]]
```

**示例 2：**

```text
输入：root = [1]
输出：[[1]]
```

**示例 3：**

```text
输入：root = []
输出：[]
```

**提示：**

- 树中节点数目在范围 `[0, 2000]` 内
- `-1000 <= Node.val <= 1000`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
from collections import deque

def level_order(root):
    if not root:
        return []
    q = deque([root])
    ans = []
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        ans.append(level)
    return ans
```

```cpp
vector<vector<int>> levelOrder(TreeNode* root) {
    if (!root) return {};
    queue<TreeNode*> q;
    q.push(root);
    vector<vector<int>> ans;
    while (!q.empty()) {
        int size = q.size();
        vector<int> level;
        while (size--) {
            TreeNode* node = q.front(); q.pop();
            level.push_back(node->val);
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        ans.push_back(level);
    }
    return ans;
}
```

</div>

#### 分析

队列按照先入先出的顺序保存待访问节点，根节点先入队，因此同一层的节点会先于下一层出队。每轮开始先固定当前队列长度 size，只弹出这 size 个节点，并把它们的孩子加入队尾，这样本轮中新加入的节点就不会混入当前层结果。逐层收集后即可得到从上到下、每层从左到右的序列，空树在开始时返回空结果。每个节点只入队和出队一次，时间为 $O(n)$；除结果外队列空间为 $O(w)$，w 为最大层宽，队列暂时混合相邻两层也不会改变这个量级。这里不能一边检查队列是否为空一边把所有孩子都算进同一层。

</div>

<div class="callout problem" markdown="1">


#### 二叉树的最大深度

<p class="problem-source"><span>简单</span><a href="https://leetcode.cn/problems/maximum-depth-of-binary-tree/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定一个二叉树 `root`，返回其最大深度。

二叉树的 **最大深度** 是指从根节点到最远叶子节点的最长路径上的节点数。

**示例 1：**

![](https://assets.leetcode.com/uploads/2020/11/26/tmp-tree.jpg)

```text
输入：root = [3,9,20,null,null,15,7]
输出：3
```

**示例 2：**

```text
输入：root = [1,null,2]
输出：2
```

**提示：**

- 树中节点的数量在 `[0, 10⁴]` 区间内。
- `-100 <= Node.val <= 100`

</div>

#### 二叉树的直径

<p class="problem-source"><span>简单</span><a href="https://leetcode.cn/problems/diameter-of-binary-tree/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一棵二叉树的根节点，返回该树的 **直径**。

二叉树的 **直径** 是指树中任意两个节点之间最长路径的 **长度**。这条路径可能经过也可能不经过根节点 `root`。

两节点之间路径的 **长度** 由它们之间边数表示。

**示例 1：**

![](https://assets.leetcode.com/uploads/2021/03/06/diamtree.jpg)

```text
输入：root = [1,2,3,4,5]
输出：3
解释：3 ，取路径 [4,2,1,3] 或 [5,2,1,3] 的长度。
```

**示例 2：**

```text
输入：root = [1,2]
输出：1
```

**提示：**

- 树中节点数目在范围 `[1, 10⁴]` 内
- `-100 <= Node.val <= 100`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def max_depth(root):
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))

def diameter_of_binary_tree(root):
    best = 0
    def depth(node):
        nonlocal best
        if not node:
            return 0
        left = depth(node.left)
        right = depth(node.right)
        best = max(best, left + right)
        return 1 + max(left, right)
    depth(root)
    return best
```

```cpp
int maxDepth(TreeNode* root) {
    if (!root) return 0;
    return 1 + max(maxDepth(root->left), maxDepth(root->right));
}

int diameterOfBinaryTree(TreeNode* root) {
    int best = 0;
    function<int(TreeNode*)> depth = [&](TreeNode* node) -> int {
        if (!node) return 0;
        int left = depth(node->left), right = depth(node->right);
        best = max(best, left + right);
        return 1 + max(left, right);
    };
    depth(root);
    return best;
}
```

</div>

#### 分析

最大深度与直径可以共享后序计算：空节点深度为 0，非空节点向父节点返回 1 加左右深度的较大值，表示从自己出发向下最多能延伸多少层。直径则考虑一条路径在当前节点连接左右两侧的情况，候选长度为 left+right，因为两侧深度以节点数计时，恰好分别等于当前节点通往两侧的边数。必须用全局 best 比较每个节点的候选，而不能只看根节点，否则会漏掉完全位于某棵子树中的最长路径；也不能把 left+right 作为向父节点返回的深度，因为父路径只能继续向一侧延伸。每个节点处理一次，时间为 $O(n)$，递归栈空间为 $O(h)$。

</div>

<div class="callout problem" markdown="1">


#### 验证二叉搜索树

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/validate-binary-search-tree/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个二叉树的根节点 `root`，判断其是否是一个有效的二叉搜索树。

**有效** 二叉搜索树定义如下：

- 节点的左子树只包含** 严格小于** 当前节点的数。
- 节点的右子树只包含 **严格大于** 当前节点的数。
- 所有左子树和右子树自身必须也是二叉搜索树。

**示例 1：**

![](https://assets.leetcode.com/uploads/2020/12/01/tree1.jpg)

```text
输入：root = [2,1,3]
输出：true
```

**示例 2：**

![](https://assets.leetcode.com/uploads/2020/12/01/tree2.jpg)

```text
输入：root = [5,1,4,null,null,3,6]
输出：false
解释：根节点的值是 5 ，但是右子节点的值是 4 。
```

**提示：**

- 树中节点数目范围在`[1, 10⁴]` 内
- `-2³¹ <= Node.val <= 2³¹ - 1`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def is_valid_bst(root):
    def dfs(node, low, high):
        if not node:
            return True
        if not (low < node.val < high):
            return False
        return dfs(node.left, low, node.val) and dfs(node.right, node.val, high)
    return dfs(root, float("-inf"), float("inf"))
```

```cpp
bool isValidBST(TreeNode* root) {
    function<bool(TreeNode*, long long, long long)> dfs =
        [&](TreeNode* node, long long low, long long high) {
            if (!node) return true;
            if (node->val <= low || node->val >= high) return false;
            return dfs(node->left, low, node->val) &&
                   dfs(node->right, node->val, high);
        };
    return dfs(root, LLONG_MIN, LLONG_MAX);
}
```

</div>

#### 分析

二叉搜索树要求左子树所有节点都小于当前节点、右子树所有节点都大于当前节点，所以仅比较直接孩子无法排除更深处的违规值。递归参数 low、high 表示从所有祖先继承的严格取值范围，进入左子树时把上界收紧到当前值，进入右子树时把下界收紧到当前值，原来的另一侧边界继续保留。这样每个节点都同时接受整条祖先路径的约束，重复值也会因严格不等号被判为非法。空节点没有违反任何条件，因此返回 True；时间为 $O(n)$，调用栈空间为 $O(h)$，初始上下界应覆盖题目的全部合法取值，不能简单拿可能出现的端点值当作严格边界。

</div>

<div class="callout problem" markdown="1">


#### 二叉树的最近公共祖先

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定一个二叉树, 找到该树中两个指定节点的最近公共祖先。

[百度百科](https://baike.baidu.com/item/%E6%9C%80%E8%BF%91%E5%85%AC%E5%85%B1%E7%A5%96%E5%85%88/8918834?fr=aladdin)中最近公共祖先的定义为：“对于有根树 T 的两个节点 p、q，最近公共祖先表示为一个节点 x，满足 x 是 p、q 的祖先且 x 的深度尽可能大（**一个节点也可以是它自己的祖先**）。”

**示例 1：**

![](https://assets.leetcode.com/uploads/2018/12/14/binarytree.png)

```text
输入：root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1
输出：3
解释：节点 5 和节点 1 的最近公共祖先是节点 3 。
```

**示例 2：**

![](https://assets.leetcode.com/uploads/2018/12/14/binarytree.png)

```text
输入：root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4
输出：5
解释：节点 5 和节点 4 的最近公共祖先是节点 5 。因为根据定义最近公共祖先节点可以为节点本身。
```

**示例 3：**

```text
输入：root = [1,2], p = 1, q = 2
输出：1
```

**提示：**

- 树中节点数目在范围 `[2, 10⁵]` 内。
- `-10⁹ <= Node.val <= 10⁹`
- 所有 `Node.val` `互不相同`。
- `p != q`
- `p` 和 `q` 均存在于给定的二叉树中。

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def lowest_common_ancestor(root, p, q):
    if not root or root is p or root is q:
        return root
    left = lowest_common_ancestor(root.left, p, q)
    right = lowest_common_ancestor(root.right, p, q)
    if left and right:
        return root
    return left or right
```

```cpp
TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    TreeNode* left = lowestCommonAncestor(root->left, p, q);
    TreeNode* right = lowestCommonAncestor(root->right, p, q);
    if (left && right) return root;
    return left ? left : right;
}
```

</div>

#### 分析

递归函数返回的是当前子树中已经发现的 p、q 或它们的最近公共祖先；遇到空节点返回空，遇到 p 或 q 则返回该节点，表示向上报告一个目标。左右递归都非空，说明两个目标分别出现在当前节点两侧，当前节点就是它们第一次汇合的位置；仅一侧非空时，把这一侧结果继续向上传递即可。如果某个目标本身就是另一个目标的祖先，遇到该目标时直接返回也符合定义。模板依赖题目保证两个目标都存在，若可能缺失，仅返回一个找到的节点不能证明公共祖先成立。最坏时间为 $O(n)$，栈空间为 $O(h)$；Python 用 is、C++ 用指针比较来判断节点身份，而不是比较节点值。

---

</div>

## Trie 前缀树



Trie 将每个字符串拆成逐字符的路径，共同前缀只存一份，因此查询某个前缀时不需要逐个比较所有单词，而是沿着对应字符依次向下走。节点表示目前已经匹配的前缀，边表示接下来匹配的字符，终止标记则表示这个前缀本身也是一个完整单词。这个标记十分重要：插入 apple 后，app 对应的路径虽然存在，却不代表 app 已经被插入。插入、完整单词查询和前缀查询可以复用同样的逐字符行走过程，只在最后是否检查终止标记上有所区别。字符集固定时可以用数组保存孩子，字符集较大或稀疏时更适合哈希表；查询成本主要由字符串长度决定，空间则取决于所有单词能够共享多少前缀。


<div class="callout problem" markdown="1">

### 模板

#### 实现 Trie (前缀树)

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/implement-trie-prefix-tree/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

**[Trie](https://baike.baidu.com/item/字典树/9825209?fr=aladdin)**（发音类似 "try"）或者说 **前缀树** 是一种树形数据结构，用于高效地存储和检索字符串数据集中的键。这一数据结构有相当多的应用情景，例如自动补全和拼写检查。

请你实现 Trie 类：

- `Trie()` 初始化前缀树对象。
- `void insert(String word)` 向前缀树中插入字符串 `word`。
- `boolean search(String word)` 如果字符串 `word` 在前缀树中，返回 `true`（即，在检索之前已经插入）；否则，返回 `false`。
- `boolean startsWith(String prefix)` 如果之前已经插入的字符串 `word` 的前缀之一为 `prefix`，返回 `true`；否则，返回 `false`。

**示例：**

```text
输入
["Trie", "insert", "search", "search", "startsWith", "insert", "search"]
[[], ["apple"], ["apple"], ["app"], ["app"], ["app"], ["app"]]
输出
[null, null, true, false, true, null, true]

解释
Trie trie = new Trie();
trie.insert("apple");
trie.search("apple");   // 返回 True
trie.search("app");     // 返回 False
trie.startsWith("app"); // 返回 True
trie.insert("app");
trie.search("app");     // 返回 True
```

**提示：**

- `1 <= word.length, prefix.length <= 2000`
- `word` 和 `prefix` 仅由小写英文字母组成
- `insert`、`search` 和 `startsWith` 调用次数 **总计** 不超过 `3 * 10⁴` 次

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
class TrieNode:
    def __init__(self):
        self.children = {}
        self.end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.end = True

    def search(self, word):
        node = self._walk(word)
        return node is not None and node.end

    def startsWith(self, prefix):
        return self._walk(prefix) is not None

    def _walk(self, text):
        node = self.root
        for ch in text:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node
```

```cpp
struct TrieNode {
    TrieNode* child[26]{};
    bool end = false;
};

class Trie {
    TrieNode* root;
public:
    Trie() : root(new TrieNode()) {}

    void insert(string word) {
        TrieNode* node = root;
        for (char c : word) {
            int i = c - 'a';
            if (!node->child[i]) node->child[i] = new TrieNode();
            node = node->child[i];
        }
        node->end = true;
    }

    bool search(string word) {
        TrieNode* node = walk(word);
        return node && node->end;
    }

    bool startsWith(string prefix) {
        return walk(prefix) != nullptr;
    }

private:
    TrieNode* walk(const string& s) {
        TrieNode* node = root;
        for (char c : s) {
            int i = c - 'a';
            if (!node->child[i]) return nullptr;
            node = node->child[i];
        }
        return node;
    }
};
```

</div>

#### 分析

插入时从根节点逐字符向下，如果对应边不存在就创建节点，最后把终点标记为完整单词结束；已有前缀会被复用，所以先插入 apple 再插入 app 时，只需把 app 对应节点的 end 设为真。search 和 startsWith 都可以先沿路径查找，差别在于 search 还必须检查终止标记，而前缀查询只需路径存在。长度为 L 的单次操作在孩子查找为常数或平均常数时间时为 $O(L)$，总节点数不超过所有插入字符串的总长度再加根节点。Python 用字典保存孩子，C++ 固定数组依赖小写英文字母假设；若扩展字符集应改换表示，实际工程还需明确动态分配节点的释放责任。

</div>

## 回溯



回溯可以看作在一棵隐式的决策树上进行深度优先搜索：路径记录已经做出的选择，递归参数描述还可以选择什么，而结束条件决定何时得到一个完整答案。进入下一层之前加入选择，返回上一层之后撤销选择，才能让后续分支从相同的起点独立探索。不同题型的差别主要体现在候选范围：子集和组合按下标递增选取，避免同一组元素仅因顺序不同而重复出现；排列关心顺序，因此每层都要重新枚举尚未使用的元素；允许重复使用的组合则可以继续从当前下标出发。剪枝是在证明某个分支不可能产生合法结果后提前停止，而不是随意跳过候选；保存答案时还应复制当前路径，避免后续撤销操作改写已经记录的结果。


<div class="callout problem" markdown="1">


#### 子集

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/subsets/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个整数数组 `nums`，数组中的元素 **互不相同**。返回该数组所有可能的子集（幂集）。

解集 **不能** 包含重复的子集。你可以按 **任意顺序** 返回解集。

**示例 1：**

```text
输入：nums = [1,2,3]
输出：[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]
```

**示例 2：**

```text
输入：nums = [0]
输出：[[],[0]]
```

**提示：**

- `1 <= nums.length <= 10`
- `-10 <= nums[i] <= 10`
- `nums` 中的所有元素 **互不相同**

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def subsets(nums):
    ans, path = [], []
    def dfs(start):
        ans.append(path.copy())
        for i in range(start, len(nums)):
            path.append(nums[i])
            dfs(i + 1)
            path.pop()
    dfs(0)
    return ans
```

```cpp
vector<vector<int>> subsets(vector<int>& nums) {
    vector<vector<int>> ans;
    vector<int> path;
    function<void(int)> dfs = [&](int start) {
        ans.push_back(path);
        for (int i = start; i < (int)nums.size(); ++i) {
            path.push_back(nums[i]);
            dfs(i + 1);
            path.pop_back();
        }
    };
    dfs(0);
    return ans;
}
```

</div>

#### 分析

每次进入 dfs(start)，当前 path 已经对应一个合法子集，因此立即保存它，空路径也就自然成为空集答案。后续只从 start 起选择元素，选完下标 i 后递归到 i+1，确保每条路径的下标严格递增，从而让同一子集不会以不同选取顺序重复出现。递归返回后 pop 撤销本次选择，使下一条分支仍然基于相同前缀；保存时必须复制 path，否则答案中的列表会随回溯一起变化。输入元素互异时共有 $2^n$ 个子集，计入复制所有结果的成本，时间为 $O(n2^n)$，输出空间也是这一量级，除输出外路径和递归栈为 $O(n)$。

</div>

<div class="callout problem" markdown="1">


#### 全排列

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/permutations/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定一个不含重复数字的数组 `nums`，返回其 *所有可能的全排列*。你可以 **按任意顺序** 返回答案。

**示例 1：**

```text
输入：nums = [1,2,3]
输出：[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]
```

**示例 2：**

```text
输入：nums = [0,1]
输出：[[0,1],[1,0]]
```

**示例 3：**

```text
输入：nums = [1]
输出：[[1]]
```

**提示：**

- `1 <= nums.length <= 6`
- `-10 <= nums[i] <= 10`
- `nums` 中的所有整数 **互不相同**

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def permute(nums):
    ans, path = [], []
    used = [False] * len(nums)
    def dfs():
        if len(path) == len(nums):
            ans.append(path.copy())
            return
        for i, x in enumerate(nums):
            if used[i]:
                continue
            used[i] = True
            path.append(x)
            dfs()
            path.pop()
            used[i] = False
    dfs()
    return ans
```

```cpp
vector<vector<int>> permute(vector<int>& nums) {
    vector<vector<int>> ans;
    vector<int> path;
    vector<bool> used(nums.size(), false);
    function<void()> dfs = [&]() {
        if (path.size() == nums.size()) {
            ans.push_back(path);
            return;
        }
        for (int i = 0; i < (int)nums.size(); ++i) {
            if (used[i]) continue;
            used[i] = true;
            path.push_back(nums[i]);
            dfs();
            path.pop_back();
            used[i] = false;
        }
    };
    dfs();
    return ans;
}
```

</div>

#### 分析

排列中顺序本身就是答案的一部分，所以每一层都要重新从整个数组中寻找可用元素，而不能像组合那样只向更大下标选择。used[i] 表示下标 i 是否已经出现在当前路径，选中后设为真并递归，返回时同时撤销路径和标记，保证兄弟分支互不影响；只有路径长度达到 n，才得到一个完整排列并复制保存。该模板依赖元素互不相同，若输入含重复值，还需在同层增加去重约束，否则不同下标上的相同值会生成重复结果。共有 $n!$ 个答案，每次保存需要 $O(n)$，时间与输出空间为 $O(n\cdot n!)$，除输出外辅助空间为 $O(n)$。

</div>

<div class="callout problem" markdown="1">


#### 组合总和

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/combination-sum/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个 **无重复元素** 的整数数组 `candidates` 和一个目标整数 `target`，找出 `candidates` 中可以使数字和为目标数 `target` 的 所有 **不同组合**，并以列表形式返回。你可以按 **任意顺序** 返回这些组合。

`candidates` 中的 **同一个** 数字可以 **无限制重复被选取**。如果至少一个数字的被选数量不同，则两种组合是不同的。

对于给定的输入，保证和为 `target` 的不同组合数少于 `150` 个。

**示例 1：**

```text
输入：candidates = [2,3,6,7], target = 7
输出：[[2,2,3],[7]]
解释：
2 和 3 可以形成一组候选，2 + 2 + 3 = 7 。注意 2 可以使用多次。
7 也是一个候选， 7 = 7 。
仅有这两种组合。
```

**示例 2：**

```text
输入: candidates = [2,3,5], target = 8
输出: [[2,2,2,2],[2,3,3],[3,5]]
```

**示例 3：**

```text
输入: candidates = [2], target = 1
输出: []
```

**提示：**

- `1 <= candidates.length <= 30`
- `2 <= candidates[i] <= 40`
- `candidates` 的所有元素 **互不相同**
- `1 <= target <= 40`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def combination_sum(candidates, target):
    ans, path = [], []
    candidates.sort()
    def dfs(start, remain):
        if remain == 0:
            ans.append(path.copy())
            return
        for i in range(start, len(candidates)):
            x = candidates[i]
            if x > remain:
                break
            path.append(x)
            dfs(i, remain - x)  # 仍从 i 开始，允许重复选
            path.pop()
    dfs(0, target)
    return ans
```

```cpp
vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
    sort(candidates.begin(), candidates.end());
    vector<vector<int>> ans;
    vector<int> path;
    function<void(int, int)> dfs = [&](int start, int remain) {
        if (remain == 0) {
            ans.push_back(path);
            return;
        }
        for (int i = start; i < (int)candidates.size(); ++i) {
            int x = candidates[i];
            if (x > remain) break;
            path.push_back(x);
            dfs(i, remain - x);  // 可重复使用当前候选
            path.pop_back();
        }
    };
    dfs(0, target);
    return ans;
}
```

</div>

#### 分析

先排序候选数，再让路径按下标非递减地选取，就能把仅仅顺序不同的方案合并为同一个组合。选择下标 i 的数后递归仍传 i，而不是 i+1，表示这个候选可以重复使用；但不会回到更小下标，所以 [2,3,2] 不会和 [2,2,3] 重复输出。由于候选都是正数，remain 会持续减小，遇到 x>remain 时后面的数也都过大，可以直接 break 剪枝，remain 为 0 时复制保存答案。这里依赖候选互异且为正；成本随搜索树与输出规模增长，通常是指数级。若最小候选为 a、目标为 T，则路径及递归栈深度至多为 $\lfloor T/a\rfloor$，另需计入排序和输出空间。

</div>

### 回溯去重的关键区别

-   **每个元素最多用一次**：递归到 `i + 1`。
-   **元素可重复使用**：递归仍从 `i` 开始。
-   **输入有重复值，结果不能重复**：先排序，在同一层跳过
    `nums[i] == nums[i-1]`。
-   **网格搜索**：标记当前格已访问，递归后恢复；不能让路径重复使用同一格。

回溯通常是指数级复杂度。先通过排序、剪枝、去重减少搜索空间，再考虑更复杂的优化。

## 堆与 Top K



堆只保证堆顶是当前最小值或最大值，并不保证内部所有元素整体有序，这使它能够以较低代价维护一个不断变化的最优候选集合。求最大的 $k$ 个元素时，反而适合维护大小为 $k$ 的小根堆：堆顶是已保留候选中最小的一个，也就是新元素必须超过的门槛；加入新元素后若数量超限，就删除这个最弱候选，最终堆中留下全局最大的 $k$ 个。求高频元素时可以先统计频次，再以频次而不是数值作为堆的优先级。Python 的 heapq 默认是小根堆，C++ 的 priority_queue 默认是大根堆，需要显式配置比较器；从堆中取出的顺序也未必是题目要求的最终展示顺序。


<div class="callout problem" markdown="1">


#### 前 K 个高频元素

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/top-k-frequent-elements/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个整数数组 `nums` 和一个整数 `k`，请你返回其中出现频率前 `k` 高的元素。你可以按 **任意顺序** 返回答案。

**示例 1：**

**输入：**nums = [1,1,1,2,2,3], k = 2

**输出：**[1,2]

**示例 2：**

**输入：**nums = [1], k = 1

**输出：**[1]

**示例 3：**

**输入：**nums = [1,2,1,2,1,2,3,1,3,2], k = 2

**输出：**[1,2]

**提示：**

- `1 <= nums.length <= 10⁵`
- `-10⁴ <= nums[i] <= 10⁴`
- `k` 的取值范围是 `[1, 数组中不相同的元素的个数]`
- 题目数据保证答案唯一，换句话说，数组中前 `k` 个高频元素的集合是唯一的

**进阶：**你所设计算法的时间复杂度 **必须** 优于 `O(n log n)`，其中 `n` 是数组大小。

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
from collections import Counter
import heapq

def top_k_frequent(nums, k):
    freq = Counter(nums)
    return heapq.nlargest(k, freq.keys(), key=freq.get)
```

```cpp
vector<int> topKFrequent(vector<int>& nums, int k) {
    unordered_map<int, int> freq;
    for (int x : nums) ++freq[x];

    // pair 的默认比较按 first、再按 second 升序；这里使用频次作为优先级。
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
    for (auto [x, f] : freq) {
        pq.push({f, x});
        if ((int)pq.size() > k) pq.pop();
    }
    vector<int> ans;
    while (!pq.empty()) {
        ans.push_back(pq.top().second);
        pq.pop();
    }
    return ans;
}
```

</div>

#### 分析

先统计每个不同元素出现的次数，之后的选择只需要在这些不同元素之间进行，而不是对原数组中的每次出现都入堆。C++ 用大小不超过 k 的小根堆保存 (频次,数值)，每次超出容量就弹出频次最小的候选；最终保留下来的正是频次最高的 k 个元素。Python 的 nlargest 直接封装了选取过程，k 接近不同元素数时还可能改走排序分支。设原数组长 n、不同元素数为 d，平均统计时间为 $O(n)$，选择阶段可按 $O(d\log(k+1))$ 估计，总空间为 $O(d+k)$，包含频次表；C++ 弹堆形成的结果不保证频次递减，本题允许任意顺序，若要排序还需额外处理。

</div>

<div class="callout problem" markdown="1">


#### 数组中的第K个最大元素

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/kth-largest-element-in-an-array/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定整数数组 `nums` 和整数 `k`，请返回数组中第 `k` 个最大的元素。

请注意，你需要找的是数组排序后的第 `k` 个最大的元素，而不是第 `k` 个不同的元素。

你必须设计并实现时间复杂度为 `O(n)` 的算法解决此问题。

**示例 1:**

```text
输入: [3,2,1,5,6,4], k = 2
输出: 5
```

**示例 2:**

```text
输入: [3,2,3,1,2,4,5,5,6], k = 4
输出: 4
```

**提示：**

- `1 <= k <= nums.length <= 10⁵`
- `-10⁴ <= nums[i] <= 10⁴`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
import heapq

def find_kth_largest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]
```

```cpp
int findKthLargest(vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> pq;
    for (int x : nums) {
        pq.push(x);
        if ((int)pq.size() > k) pq.pop();
    }
    return pq.top();
}
```

</div>

#### 分析

始终保留已经扫描部分中最大的 k 个数，那么其中最小的那个就是当前的第 k 大候选，因此这里需要小根堆而不是大根堆。新元素先加入，若数量超过 k 就弹出最小值，等价于从原候选与新元素中丢掉最不可能进入最终前 k 名的一项；这一不变量会随扫描保持到结束，堆顶就是答案。重复值按出现次数参与排名，不需要先去重，例如两个相等的大数会占据两个名次。模板要求 $1\le k\le n$，时间可统一写为 $O(n\log(k+1))$，堆空间为 $O(k)$；若希望获得平均线性时间且允许修改数组，可以使用后面的快速选择。

---

</div>

## 区间问题



区间问题看似需要让每个区间与其他所有区间比较，但排序后通常可以只维护一个关键边界。按起点排序适合合并区间：后来的区间不会向左伸得更远，只需判断它是否接上当前已经合并的最后一个区间；按终点排序适合选择尽可能多的不重叠区间：优先保留结束最早的区间，可以给后续选择留下最大的空间。因此不能把“区间题先排序”当成完整思路，还要解释为何选择这个排序键，以及扫描时维护的终点代表什么。端点关系必须根据题意确定，闭区间的合并可以把相接视为连通，而安排互不冲突的活动时又可能允许一个活动恰在另一个结束时开始。


<div class="callout problem" markdown="1">


#### 合并区间

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/merge-intervals/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

以数组 `intervals` 表示若干个区间的集合，其中单个区间为 `intervals[i] = [start_i, end_i]`。请你合并所有重叠的区间，并返回 *一个不重叠的区间数组，该数组需恰好覆盖输入中的所有区间*。

**示例 1：**

```text
输入：intervals = [[1,3],[2,6],[8,10],[15,18]]
输出：[[1,6],[8,10],[15,18]]
解释：区间 [1,3] 和 [2,6] 重叠, 将它们合并为 [1,6].
```

**示例 2：**

```text
输入：intervals = [[1,4],[4,5]]
输出：[[1,5]]
解释：区间 [1,4] 和 [4,5] 可被视为重叠区间。
```

**示例 3：**

```text
输入：intervals = [[4,7],[1,4]]
输出：[[1,7]]
解释：区间 [1,4] 和 [4,7] 可被视为重叠区间。
```

**提示：**

- `1 <= intervals.length <= 10⁴`
- `intervals[i].length == 2`
- `0 <= start_i <= end_i <= 10⁴`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def merge_intervals(intervals):
    intervals.sort(key=lambda x: x[0])
    ans = []
    for start, end in intervals:
        if not ans or start > ans[-1][1]:
            ans.append([start, end])
        else:
            ans[-1][1] = max(ans[-1][1], end)
    return ans
```

```cpp
vector<vector<int>> merge(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end(),
         [](const auto& a, const auto& b) { return a[0] < b[0]; });
    vector<vector<int>> ans;
    for (auto& interval : intervals) {
        if (ans.empty() || interval[0] > ans.back()[1]) {
            ans.push_back(interval);
        } else {
            ans.back()[1] = max(ans.back()[1], interval[1]);
        }
    }
    return ans;
}
```

</div>

#### 分析

按起点排序后，新区间不可能再插到已处理结果的前方，因此只需判断它是否与结果中的最后一个区间相交。若新区间起点大于最后区间终点，二者之间有空隙，可以另开一段；否则应扩展最后区间终点为两者较大值，不能直接用新区间终点覆盖，因为新区间可能完全被包含在旧区间内。这个扫描不变量把原来的两两比较压缩成与最后一段的单次比较，闭区间端点相接也会按当前条件合并。排序决定总时间为 $O(n\log n)$，扫描为 $O(n)$；结果最坏占 $O(n)$ 空间，另有语言排序实现的临时空间，输入区间的原顺序也会被改变。

</div>

<div class="callout problem" markdown="1">


**附件未包含该题原文，以下为题意说明。**

**题面（概述）**：给定区间列表，删除尽可能少的区间，使剩余区间之间没有重叠，返回最少删除数。本题中仅端点相接不算重叠。

**示例**：[[1, 2], [2, 3], [1, 3]] → 1。

[LeetCode 435 原题](https://leetcode.com/problems/non-overlapping-intervals/)

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def erase_overlap_intervals(intervals):
    intervals.sort(key=lambda x: x[1])
    removed = 0
    end = float("-inf")
    for start, finish in intervals:
        if start < end:
            removed += 1
        else:
            end = finish
    return removed
```

```cpp
int eraseOverlapIntervals(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end(),
         [](const auto& a, const auto& b) { return a[1] < b[1]; });
    int removed = 0;
    long long end = LLONG_MIN;
    for (auto& interval : intervals) {
        if (interval[0] < end) ++removed;
        else end = interval[1];
    }
    return removed;
}
```

</div>

#### 分析

最少删除多少区间，等价于最多能保留多少个互不重叠区间。按结束位置升序处理并优先保留最早结束的区间，是因为任何以更晚结束区间开头的最优方案，都能把它替换成当前更早结束的区间，而不减少后面可接入的区间数。扫描中 end 记录最后一个保留区间的终点，若新区间 start<end 就发生冲突，应删除新区间；否则保留并更新 end。这里允许前一区间结束点与后一区间开始点相同，若题意把相接也算冲突，需要调整比较符号。时间为 $O(n\log n)$，扫描只用 $O(1)$ 变量，实际额外空间还取决于排序实现。

</div>

## 贪心算法



贪心算法不枚举所有未来决策，而是在当前状态下直接保留一个可以证明足够好的选择。它成立的关键不是“眼下收益最大”，而是这个选择不会让后面的最优解变差：例如区间调度优先选结束早的区间，是因为把其他可选区间替换成它后，后续仍然有至少同样多的空间；跳跃游戏维护最远可达位置，是因为对于能否到达终点而言，具体通过哪条路径到达较近位置已经不重要。设计算法时应明确当前摘要信息如何覆盖所有过去的选择，再通过交换论证、支配关系或逐层扩张说明为何无需回头。如果一个当前选择会影响后续代价，却找不到这种安全替换的理由，通常就需要考虑动态规划而不是直接贪心。


<div class="callout problem" markdown="1">


#### 跳跃游戏

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/jump-game/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个非负整数数组 `nums`，你最初位于数组的 **第一个下标**。数组中的每个元素代表你在该位置可以跳跃的最大长度。

判断你是否能够到达最后一个下标，如果可以，返回 `true`；否则，返回 `false`。

**示例 1：**

```text
输入：nums = [2,3,1,1,4]
输出：true
解释：可以先跳 1 步，从下标 0 到达下标 1, 然后再从下标 1 跳 3 步到达最后一个下标。
```

**示例 2：**

```text
输入：nums = [3,2,1,0,4]
输出：false
解释：无论怎样，总会到达下标为 3 的位置。但该下标的最大跳跃长度是 0 ， 所以永远不可能到达最后一个下标。
```

**提示：**

- `1 <= nums.length <= 10⁴`
- `0 <= nums[i] <= 10⁵`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def can_jump(nums):
    farthest = 0
    for i, jump in enumerate(nums):
        if i > farthest:
            return False
        farthest = max(farthest, i + jump)
        if farthest >= len(nums) - 1:
            return True
    return True
```

```cpp
bool canJump(vector<int>& nums) {
    int farthest = 0;
    for (int i = 0; i < (int)nums.size(); ++i) {
        if (i > farthest) return false;
        farthest = max(farthest, i + nums[i]);
        if (farthest >= (int)nums.size() - 1) return true;
    }
    return true;
}
```

</div>

#### 分析

只要能到达某个下标 i，就能从它之前的某种合法路径出发，再选择跳到 i+nums[i] 以内的位置，因此不必记录到达每个位置的具体路线，只需维护当前最远可达下标 farthest。扫描时若 i 已经大于 farthest，说明已知可达位置的所有跳跃都跨不过这个断点，后面的元素即使数值很大也无法使用；否则用 i+nums[i] 扩展最远边界，覆盖到终点即可提前返回成功。这个摘要保留了可达性所需的全部信息，但不负责计算最少跳跃次数。每个位置至多检查一次，时间为 $O(n)$，额外空间为 $O(1)$，单元素数组无需跳跃也会判为可达。

</div>

<div class="callout problem" markdown="1">


#### 跳跃游戏 II

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/jump-game-ii/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定一个长度为 `n` 的 **0 索引**整数数组 `nums`。初始位置在下标 0。

每个元素 `nums[i]` 表示从索引 `i` 向后跳转的最大长度。换句话说，如果你在索引 `i` 处，你可以跳转到任意 `(i + j)` 处：

- `0 <= j <= nums[i]` 且
- `i + j < n`

返回到达 `n - 1` 的最小跳跃次数。测试用例保证可以到达 `n - 1`。

**示例 1:**

```text
输入: nums = [2,3,1,1,4]
输出: 2
解释: 跳到最后一个位置的最小跳跃数是 2。
     从下标为 0 跳到下标为 1 的位置，跳 1 步，然后跳 3 步到达数组的最后一个位置。
```

**示例 2:**

```text
输入: nums = [2,3,0,1,4]
输出: 2
```

**提示:**

- `1 <= nums.length <= 10⁴`
- `0 <= nums[i] <= 1000`
- 题目保证可以到达 `n - 1`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def jump(nums):
    jumps = 0
    current_end = farthest = 0
    for i in range(len(nums) - 1):
        farthest = max(farthest, i + nums[i])
        if i == current_end:
            jumps += 1
            current_end = farthest
    return jumps
```

```cpp
int jump(vector<int>& nums) {
    int jumps = 0, currentEnd = 0, farthest = 0;
    for (int i = 0; i < (int)nums.size() - 1; ++i) {
        farthest = max(farthest, i + nums[i]);
        if (i == currentEnd) {
            ++jumps;
            currentEnd = farthest;
        }
    }
    return jumps;
}
```

</div>

#### 分析

可以把每次跳跃看成 BFS 的一层：current_end 是使用当前跳跃次数所能覆盖的最右边界，扫描这一层内的所有位置时，用 farthest 汇总再跳一次最多能延伸到哪里。当扫描到 current_end，说明当前层所有选择都已经比较过，必须增加一次跳跃，并把下一层边界统一更新为 farthest，而不是在中途因为某个位置看起来更远就立即计数。循环只到倒数第二个位置，避免已经到达终点后再额外跳一次。原题保证终点可达，因此无需无解分支；若取消该保证，应检测边界无法继续扩张的情况。时间为 $O(n)$，额外空间为 $O(1)$，并没有实际建立 BFS 队列。

</div>

<div class="callout problem" markdown="1">


#### 买卖股票的最佳时机

<p class="problem-source"><span>简单</span><a href="https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定一个数组 `prices`，它的第 `i` 个元素 `prices[i]` 表示一支给定股票第 `i` 天的价格。

你只能选择 **某一天** 买入这只股票，并选择在 **未来的某一个不同的日子** 卖出该股票。设计一个算法来计算你所能获取的最大利润。

返回你可以从这笔交易中获取的最大利润。如果你不能获取任何利润，返回 `0`。

**示例 1：**

```text
输入：[7,1,5,3,6,4]
输出：5
解释：在第 2 天（股票价格 = 1）的时候买入，在第 5 天（股票价格 = 6）的时候卖出，最大利润 = 6-1 = 5 。
     注意利润不能是 7-1 = 6, 因为卖出价格需要大于买入价格；同时，你不能在买入前卖出股票。
```

**示例 2：**

```text
输入：prices = [7,6,4,3,1]
输出：0
解释：在这种情况下, 没有交易完成, 所以最大利润为 0。
```

**提示：**

- `1 <= prices.length <= 10⁵`
- `0 <= prices[i] <= 10⁴`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def max_profit(prices):
    min_price = float("inf")
    best = 0
    for price in prices:
        min_price = min(min_price, price)
        best = max(best, price - min_price)
    return best
```

```cpp
int maxProfit(vector<int>& prices) {
    int minPrice = INT_MAX, best = 0;
    for (int price : prices) {
        minPrice = min(minPrice, price);
        best = max(best, price - minPrice);
    }
    return best;
}
```

</div>

#### 分析

把当天价格视为卖出价时，最好的买入时机一定是此前出现过的最低价格，因此只需随着扫描维护 min_price，再比较当天卖出能获得的利润与历史最大利润。先更新最低价再计算利润相当于允许当天买卖得到 0，不会引入负利润，也不会改变只能先买后卖的最优正收益，因为真正的最低历史买价始终被保留。best 从 0 开始，使价格一直下降时表示不进行交易；这一逻辑只适用于最多完成一次交易，不能直接套到允许多次交易或带手续费的版本。每个价格只处理一次，时间为 $O(n)$，额外空间为 $O(1)$。

---

</div>

## Kadane 与最大子数组



最大子数组问题的关键是把全局答案拆成“以每个位置结尾的最优答案”，因为连续性决定了当前位置只能接在前一个位置之后，不能跳着选择。对于最大和，若前一段的和为负，把它接到当前元素前面只会拖累结果，因此当前状态只需比较从当前元素重新开始和延续之前的子数组；全局答案再从所有结尾状态中取最大值。最大乘积仍然使用这一结构，却不能只保留最大值，因为负数会把原先最小的负积翻成最大的正积，所以必须同时记录以当前位置结尾的最大积和最小积。应区分“必须包含当前元素的状态”和“截至当前出现过的全局最优”，否则容易丢掉连续性约束或错误处理全负数组。


<div class="callout problem" markdown="1">


#### 最大子数组和

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/maximum-subarray/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个整数数组 `nums`，请你找出一个具有最大和的连续子数组（子数组最少包含一个元素），返回其最大和。

**子数组** 是数组中的一个连续部分。

**示例 1：**

```text
输入：nums = [-2,1,-3,4,-1,2,1,-5,4]
输出：6
解释：连续子数组 [4,-1,2,1] 的和最大，为 6 。
```

**示例 2：**

```text
输入：nums = [1]
输出：1
```

**示例 3：**

```text
输入：nums = [5,4,-1,7,8]
输出：23
```

**提示：**

- `1 <= nums.length <= 10⁵`
- `-10⁴ <= nums[i] <= 10⁴`

**进阶：**如果你已经实现复杂度为 `O(n)` 的解法，尝试使用更为精妙的 **分治法** 求解。

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def max_sub_array(nums):
    current = best = nums[0]
    for x in nums[1:]:
        current = max(x, current + x)
        best = max(best, current)
    return best
```

```cpp
int maxSubArray(vector<int>& nums) {
    int current = nums[0], best = nums[0];
    for (int i = 1; i < (int)nums.size(); ++i) {
        current = max(nums[i], current + nums[i]);
        best = max(best, current);
    }
    return best;
}
```

</div>

#### 分析

current 表示必须以当前位置结尾的最大子数组和，而 best 表示此前所有结尾中出现过的全局最大值。新元素 x 加入时，任何合法子数组要么只包含 x，要么接在前一位置结尾的最优子数组之后，因此转移为 max(x,current+x)，不需要保留更差的前缀。初始化为首元素而不是 0，是为了尊重子数组非空的要求，确保全负数组返回最大的那个负数。时间为 $O(n)$，滚动状态只需 $O(1)$ 空间；但当前 Python 循环使用 nums[1:]，会先创建 $O(n)$ 的切片，因此这份 Python 实现的实际额外空间为 $O(n)$，C++ 版本为 $O(1)$。

</div>

<div class="callout problem" markdown="1">


#### 乘积最大子数组

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/maximum-product-subarray/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个整数数组 `nums`，请你找出数组中乘积最大的非空连续 子数组（该子数组中至少包含一个数字），并返回该子数组所对应的乘积。

测试用例的答案是一个 **32-位** 整数。

**请注意**，一个只包含一个元素的数组的乘积是这个元素的值。

**示例 1:**

```text
输入: nums = [2,3,-2,4]
输出: 6
解释: 子数组 [2,3] 有最大乘积 6。
```

**示例 2:**

```text
输入: nums = [-2,0,-1]
输出: 0
解释: 结果不能为 2, 因为 [-2,-1] 不是子数组。
```

**提示:**

- `1 <= nums.length <= 2 * 10⁴`
- `-10 <= nums[i] <= 10`
- `nums` 的任何子数组的乘积都 **保证** 是一个 **32-位** 整数

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def max_product(nums):
    cur_max = cur_min = best = nums[0]
    for x in nums[1:]:
        if x < 0:
            cur_max, cur_min = cur_min, cur_max
        cur_max = max(x, cur_max * x)
        cur_min = min(x, cur_min * x)
        best = max(best, cur_max)
    return best
```

```cpp
int maxProduct(vector<int>& nums) {
    int curMax = nums[0], curMin = nums[0], best = nums[0];
    for (int i = 1; i < (int)nums.size(); ++i) {
        int x = nums[i];
        if (x < 0) swap(curMax, curMin);
        curMax = max(x, curMax * x);
        curMin = min(x, curMin * x);
        best = max(best, curMax);
    }
    return best;
}
```

</div>

#### 分析

以当前位置结尾的最大乘积不仅可能来自此前最大乘积继续乘 x，也可能来自此前最小的负乘积遇到负数后翻转成正数，因此需要同时保留 cur_max 与 cur_min。当 x 为负时先交换二者，随后分别比较从 x 重新开始和延续旧子数组，就等价于在所有必要候选之间取最大与最小；遇到 0 时两个状态自然归零，后续也可以重新开始。全局 best 只与新的 cur_max 比较，不能把它与必须包含当前位置的状态混用。时间为 $O(n)$，状态变量空间为 $O(1)$，但当前 Python 的 nums[1:] 切片使实际额外空间为 $O(n)$；C++ 还需确保中间乘积落在题目保证的整数范围内。

</div>

## 动态规划：一维 DP



动态规划把许多重复出现的子问题归并为同一个状态，使每个状态只计算一次。一维 DP 常用前缀长度、金额或处理到的下标作为状态，但状态并不是随便取一个 dp 数组名，而是要能用一句明确的话解释，例如“前 i 间房屋能偷到的最大金额”或“凑出金额 i 所需的最少硬币数”。状态含义确定后，再从最后一次选择反推它依赖哪些更小的状态，并给空前缀、零金额或前几个位置设置合理初值。遍历顺序必须保证依赖已经求出，不可达状态也要用与求最大、求最小或判断可行性相匹配的值表示。若每次只依赖固定数量的旧状态，可以改成滚动变量，但应先理解完整转移，再压缩空间，避免覆盖仍然需要使用的信息。


<div class="callout problem" markdown="1">


#### 爬楼梯

<p class="problem-source"><span>简单</span><a href="https://leetcode.cn/problems/climbing-stairs/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

假设你正在爬楼梯。需要 `n` 阶你才能到达楼顶。

每次你可以爬 `1` 或 `2` 个台阶。你有多少种不同的方法可以爬到楼顶呢？

**示例 1：**

```text
输入：n = 2
输出：2
解释：有两种方法可以爬到楼顶。
1. 1 阶 + 1 阶
2. 2 阶
```

**示例 2：**

```text
输入：n = 3
输出：3
解释：有三种方法可以爬到楼顶。
1. 1 阶 + 1 阶 + 1 阶
2. 1 阶 + 2 阶
3. 2 阶 + 1 阶
```

**提示：**

- `1 <= n <= 45`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def climb_stairs(n):
    if n <= 2:
        return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b
```

```cpp
int climbStairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    for (int i = 3; i <= n; ++i) {
        int c = a + b;
        a = b;
        b = c;
    }
    return b;
}
```

</div>

#### 分析

到达第 i 级台阶的最后一步只能来自第 i-1 级的一步，或第 i-2 级的两步，这两类方案互不重叠且覆盖全部可能，因此方案数相加得到 dp[i]=dp[i-1]+dp[i-2]。代码以第一级 1 种、第二级 2 种作为初值，再用 a、b 保存相邻两个状态；每轮同时把旧 b 移到 a，并把两者之和作为新 b，避免先覆盖旧值。这里不是每次贪心选择爬一阶还是两阶，而是在汇总所有选择的数量。原题 n 为正，n 为 1 或 2 时直接返回，之后迭代的时间为 $O(n)$，额外空间为 $O(1)$，计数范围应服从语言整数类型与题目约束。

</div>

<div class="callout problem" markdown="1">


#### 打家劫舍

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/house-robber/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

你是一个专业的小偷，计划偷窃沿街的房屋。每间房内都藏有一定的现金，影响你偷窃的唯一制约因素就是相邻的房屋装有相互连通的防盗系统，**如果两间相邻的房屋在同一晚上被小偷闯入，系统会自动报警**。

给定一个代表每个房屋存放金额的非负整数数组，计算你** 不触动警报装置的情况下**，一夜之内能够偷窃到的最高金额。

**示例 1：**

```text
输入：[1,2,3,1]
输出：4
解释：偷窃 1 号房屋 (金额 = 1) ，然后偷窃 3 号房屋 (金额 = 3)。
     偷窃到的最高金额 = 1 + 3 = 4 。
```

**示例 2：**

```text
输入：[2,7,9,3,1]
输出：12
解释：偷窃 1 号房屋 (金额 = 2), 偷窃 3 号房屋 (金额 = 9)，接着偷窃 5 号房屋 (金额 = 1)。
     偷窃到的最高金额 = 2 + 9 + 1 = 12 。
```

**提示：**

- `1 <= nums.length <= 100`
- `0 <= nums[i] <= 400`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def rob(nums):
    prev2, prev1 = 0, 0
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1
```

```cpp
int rob(vector<int>& nums) {
    int prev2 = 0, prev1 = 0;
    for (int x : nums) {
        int cur = max(prev1, prev2 + x);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}
```

</div>

#### 分析

设已经处理到当前房屋，最优方案只有两类：不偷这间，收益沿用前一间处理完的最优值；偷这间，则不能偷紧邻的上一间，收益应是前两间的最优值加当前金额。prev1 与 prev2 分别保存这两个历史状态，更新时取 max(prev1,prev2+x)，因此既覆盖所有合法方案，也没有重复考虑不合法的相邻选择。Python 同时赋值使用的都是更新前的旧值，改写成分开的语句时要特别注意保存顺序。初值均为 0 对应尚未处理任何房屋，空输入也自然返回 0。时间为 $O(n)$，额外空间为 $O(1)$，如果房屋围成环，还需另行拆分首尾不能同时选择的情况。

</div>

<div class="callout problem" markdown="1">


#### 零钱兑换

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/coin-change/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个整数数组 `coins`，表示不同面额的硬币；以及一个整数 `amount`，表示总金额。

计算并返回可以凑成总金额所需的 **最少** 的硬币个数。如果没有任何一种硬币组合能组成总金额，返回 -1。

你可以认为每种硬币的数量是无限的。

**示例 1：**

```text
输入：coins = [1, 2, 5], amount = 11
输出：3
解释：11 = 5 + 5 + 1
```

**示例 2：**

```text
输入：coins = [2], amount = 3
输出：-1
```

**示例 3：**

```text
输入：coins = [1], amount = 0
输出：0
```

**提示：**

- `1 <= coins.length <= 12`
- `1 <= coins[i] <= 2³¹ - 1`
- `0 <= amount <= 10⁴`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def coin_change(coins, amount):
    INF = amount + 1
    dp = [INF] * (amount + 1)
    dp[0] = 0
    for value in range(1, amount + 1):
        for coin in coins:
            if coin <= value:
                dp[value] = min(dp[value], dp[value - coin] + 1)
    return -1 if dp[amount] == INF else dp[amount]
```

```cpp
int coinChange(vector<int>& coins, int amount) {
    const int INF = amount + 1;
    vector<int> dp(amount + 1, INF);
    dp[0] = 0;
    for (int value = 1; value <= amount; ++value) {
        for (int coin : coins) {
            if (coin <= value)
                dp[value] = min(dp[value], dp[value - coin] + 1);
        }
    }
    return dp[amount] == INF ? -1 : dp[amount];
}
```

</div>

#### 分析

dp[value] 表示恰好凑出金额 value 所需的最少硬币数，从最后一枚硬币 coin 反推，前面必须先凑出 value-coin，因此在所有合法 coin 中取 dp[value-coin]+1 的最小值。金额从小到大更新，允许同一种硬币在不同阶段反复使用，符合无限供应的条件；这不是选择尽可能大硬币的贪心，因为较大的面额并不一定减少最终枚数。dp[0]=0 是合法起点，其余用 amount+1 表示不可达，在硬币面额为正整数时这个值一定大于任何可行最少枚数。设金额为 A、面额数为 C，时间为 $O(AC)$，空间为 $O(A)$，最终仍是不可达标记时返回 -1。

</div>

<div class="callout problem" markdown="1">


#### 最长递增子序列

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/longest-increasing-subsequence/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个整数数组 `nums`，找到其中最长严格递增子序列的长度。

**子序列** 是由数组派生而来的序列，删除（或不删除）数组中的元素而不改变其余元素的顺序。例如，`[3,6,2,7]` 是数组 `[0,3,1,6,2,2,7]` 的子序列。

**示例 1：**

```text
输入：nums = [10,9,2,5,3,7,101,18]
输出：4
解释：最长递增子序列是 [2,3,7,101]，因此长度为 4 。
```

**示例 2：**

```text
输入：nums = [0,1,0,3,2,3]
输出：4
```

**示例 3：**

```text
输入：nums = [7,7,7,7,7,7,7]
输出：1
```

**提示：**

- `1 <= nums.length <= 2500`
- `-10⁴ <= nums[i] <= 10⁴`

**进阶：**

- 你能将算法的时间复杂度降低到 `O(n log(n))` 吗?

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
from bisect import bisect_left

def length_of_lis(nums):
    tails = []
    for x in nums:
        i = bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)
```

```cpp
int lengthOfLIS(vector<int>& nums) {
    vector<int> tails;
    for (int x : nums) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return tails.size();
}
```

</div>

#### 分析

tails[i] 记录长度为 i+1 的严格递增子序列能够取得的最小结尾，而不是直接存储某一条完整的最优子序列。结尾越小，未来越容易接上新数，因此遇到 x 时用二分寻找第一个不小于它的位置并替换，相当于在不改变该长度可达性的前提下改善结尾；若 x 大于所有结尾，就能把最长长度再扩展一位。使用 bisect_left 或 lower_bound 会让相等元素替换同一位置，而不是增长长度，正好对应严格递增。tails 不一定来自同一条原数组路径，所以仅凭它不能直接返回 LIS 的内容；求长度的时间为 $O(n\log n)$，空间为 $O(n)$。

</div>

<div class="callout problem" markdown="1">


#### 单词拆分

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/word-break/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个字符串 `s` 和一个字符串列表 `wordDict` 作为字典。如果可以利用字典中出现的一个或多个单词拼接出 `s` 则返回 `true`。

**注意：**不要求字典中出现的单词全部都使用，并且字典中的单词可以重复使用。

**示例 1：**

```text
输入: s = "leetcode", wordDict = ["leet", "code"]
输出: true
解释: 返回 true 因为 "leetcode" 可以由 "leet" 和 "code" 拼接成。
```

**示例 2：**

```text
输入: s = "applepenapple", wordDict = ["apple", "pen"]
输出: true
解释: 返回 true 因为 "applepenapple" 可以由 "apple" "pen" "apple" 拼接成。
     注意，你可以重复使用字典中的单词。
```

**示例 3：**

```text
输入: s = "catsandog", wordDict = ["cats", "dog", "sand", "and", "cat"]
输出: false
```

**提示：**

- `1 <= s.length <= 300`
- `1 <= wordDict.length <= 1000`
- `1 <= wordDict[i].length <= 20`
- `s` 和 `wordDict[i]` 仅由小写英文字母组成
- `wordDict` 中的所有字符串 **互不相同**

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def word_break(s, word_dict):
    words = set(word_dict)
    dp = [False] * (len(s) + 1)
    dp[0] = True
    for i in range(1, len(s) + 1):
        for j in range(i):
            if dp[j] and s[j:i] in words:
                dp[i] = True
                break
    return dp[-1]
```

```cpp
bool wordBreak(string s, vector<string>& wordDict) {
    unordered_set<string> words(wordDict.begin(), wordDict.end());
    int n = s.size();
    vector<bool> dp(n + 1, false);
    dp[0] = true;
    for (int i = 1; i <= n; ++i) {
        for (int j = 0; j < i; ++j) {
            if (dp[j] && words.count(s.substr(j, i - j))) {
                dp[i] = true;
                break;
            }
        }
    }
    return dp[n];
}
```

</div>

#### 分析

dp[i] 表示前 i 个字符能否完全拆成字典单词，因此只要存在分界点 j，使前 j 个字符已经可拆且 s[j:i] 本身在字典中，就可以令 dp[i] 为真并停止枚举。dp[0]=True 表示空前缀已经完成拆分，它让从开头取出的第一个单词也能按同一公式转移；枚举所有较短前缀在先，则保证 dp[j] 已有结果。状态对至多 $O(n^2)$ 个，但当前 Python 切片与 C++ substr 都需要构造子串，再计入字符串哈希成本，最坏时间可达 $O(n^3)$，不能简单按两层循环记成平方。除字典存储外，DP 与临时子串空间为 $O(n)$，可按字典最大词长限制分界范围来减少无效检查。

</div>

## 动态规划：二维 DP



二维 DP 用两个坐标描述子问题，常见的是两个字符串的前缀长度，或者网格中的行列位置。理解它时可以先给边界上的空状态赋予实际含义：把空串变成长度为 j 的字符串需要 j 次插入，到达网格第一行或第一列通常只有一条路径。随后考虑如何通过最后一个字符、最后一次操作或最后一步移动，把当前问题还原成上方、左方或左上方已经解决的子问题。两个下标表示“前多少个元素”时，访问实际字符要减一，这是很多越界与漏算的来源。背包虽然可以压成一维数组，逻辑上仍然包含“处理了哪些物品”和“当前容量”两个维度，压缩后的正序或倒序更新正是在控制转移使用上一层还是当前层的信息。


<div class="callout problem" markdown="1">


#### 不同路径

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/unique-paths/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

一个机器人位于一个 `m x n` 网格的左上角 （起始点在下图中标记为 “Start”）。

机器人每次只能向下或者向右移动一步。机器人试图达到网格的右下角（在下图中标记为 “Finish”）。

问总共有多少条不同的路径？

**示例 1：**

![题图](https://pic.leetcode.cn/1697422740-adxmsI-image.png)

```text
输入：m = 3, n = 7
输出：28
```

**示例 2：**

```text
输入：m = 3, n = 2
输出：3
解释：
从左上角开始，总共有 3 条路径可以到达右下角。
1. 向右 -> 向下 -> 向下
2. 向下 -> 向下 -> 向右
3. 向下 -> 向右 -> 向下
```

**示例 3：**

```text
输入：m = 7, n = 3
输出：28
```

**示例 4：**

```text
输入：m = 3, n = 3
输出：6
```

**提示：**

- `1 <= m, n <= 100`
- 题目数据保证答案小于等于 `2 * 10⁹`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def unique_paths(m, n):
    dp = [[1] * n for _ in range(m)]
    for i in range(1, m):
        for j in range(1, n):
            dp[i][j] = dp[i - 1][j] + dp[i][j - 1]
    return dp[-1][-1]
```

```cpp
int uniquePaths(int m, int n) {
    vector<vector<int>> dp(m, vector<int>(n, 1));
    for (int i = 1; i < m; ++i)
        for (int j = 1; j < n; ++j)
            dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
    return dp[m - 1][n - 1];
}
```

</div>

#### 分析

dp[i][j] 表示从左上角走到格子 (i,j) 的路径数，因为只允许向下或向右，最后一步只能来自上方或左方，两种来源互不重叠，所以当前路径数是 dp[i-1][j]+dp[i][j-1]。第一行和第一列只能沿唯一方向到达，因此全部初始化为 1；从第二行、第二列开始填表，就保证依赖已经计算完毕。当前 Python 和 C++ 都实际保存了整张二维表，因此时间为 $O(mn)$，空间也为 $O(mn)$，而不是一维滚动数组的空间。如果只求最终数量，可以让一行数组中的旧值表示上方、新的前一项表示左方，再把空间优化到 $O(n)$。

</div>

<div class="callout problem" markdown="1">


#### 最长公共子序列

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/longest-common-subsequence/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定两个字符串 `text1` 和 `text2`，返回这两个字符串的最长 **公共子序列** 的长度。如果不存在 **公共子序列**，返回 `0`。

一个字符串的 **子序列** 是指这样一个新的字符串：它是由原字符串在不改变字符的相对顺序的情况下删除某些字符（也可以不删除任何字符）后组成的新字符串。

- 例如，`"ace"` 是 `"abcde"` 的子序列，但 `"aec"` 不是 `"abcde"` 的子序列。

两个字符串的 **公共子序列** 是这两个字符串所共同拥有的子序列。

**示例 1：**

```text
输入：text1 = "abcde", text2 = "ace"
输出：3
解释：最长公共子序列是 "ace" ，它的长度为 3 。
```

**示例 2：**

```text
输入：text1 = "abc", text2 = "abc"
输出：3
解释：最长公共子序列是 "abc" ，它的长度为 3 。
```

**示例 3：**

```text
输入：text1 = "abc", text2 = "def"
输出：0
解释：两个字符串没有公共子序列，返回 0 。
```

**提示：**

- `1 <= text1.length, text2.length <= 1000`
- `text1` 和 `text2` 仅由小写英文字符组成。

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def longest_common_subsequence(text1, text2):
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]
```

```cpp
int longestCommonSubsequence(string text1, string text2) {
    int m = text1.size(), n = text2.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
    for (int i = 1; i <= m; ++i) {
        for (int j = 1; j <= n; ++j) {
            if (text1[i - 1] == text2[j - 1])
                dp[i][j] = dp[i - 1][j - 1] + 1;
            else
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
    return dp[m][n];
}
```

</div>

#### 分析

dp[i][j] 表示两个字符串前 i 个、前 j 个字符的最长公共子序列长度，前缀为空时长度为 0，因此多留一行一列作为边界。末尾字符相同时，可以在两个更短前缀的最优公共子序列后接上这个字符，得到 dp[i-1][j-1]+1；不同时，二者不可能同时充当同一个匹配位置，所以分别舍弃一侧末尾并取更大值。子序列允许中间跳过字符，不能误套要求连续的公共子串转移。填表时间与空间均为 $O(mn)$；若只需要长度，可以滚动压缩到 $O(\min(m,n))$ 空间，但要保存仍需使用的左上角旧值，若要恢复具体序列则还需记录或重建路径。

</div>

<div class="callout problem" markdown="1">


#### 编辑距离

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/edit-distance/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你两个单词 `word1` 和 `word2`， *请返回将 `word1` 转换成 `word2` 所使用的最少操作数*。

你可以对一个单词进行如下三种操作：

- 插入一个字符
- 删除一个字符
- 替换一个字符

**示例 1：**

```text
输入：word1 = "horse", word2 = "ros"
输出：3
解释：
horse -> rorse (将 'h' 替换为 'r')
rorse -> rose (删除 'r')
rose -> ros (删除 'e')
```

**示例 2：**

```text
输入：word1 = "intention", word2 = "execution"
输出：5
解释：
intention -> inention (删除 't')
inention -> enention (将 'i' 替换为 'e')
enention -> exention (将 'n' 替换为 'x')
exention -> exection (将 'n' 替换为 'c')
exection -> execution (插入 'u')
```

**提示：**

- `0 <= word1.length, word2.length <= 500`
- `word1` 和 `word2` 由小写英文字母组成

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def min_distance(word1, word2):
    m, n = len(word1), len(word2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(
                    dp[i - 1][j],      # 删除
                    dp[i][j - 1],      # 插入
                    dp[i - 1][j - 1]   # 替换
                )
    return dp[m][n]
```

```cpp
int minDistance(string word1, string word2) {
    int m = word1.size(), n = word2.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1));
    for (int i = 0; i <= m; ++i) dp[i][0] = i;
    for (int j = 0; j <= n; ++j) dp[0][j] = j;
    for (int i = 1; i <= m; ++i) {
        for (int j = 1; j <= n; ++j) {
            if (word1[i - 1] == word2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + min({
                    dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]
                });
            }
        }
    }
    return dp[m][n];
}
```

</div>

#### 分析

dp[i][j] 表示把 word1 的前 i 个字符变成 word2 的前 j 个字符所需的最少操作数。末尾字符相同就直接继承左上角状态；不同则考虑最后一步是删除源串末尾、为源串插入目标末尾，或替换源串末尾，分别对应 dp[i-1][j]、dp[i][j-1]、dp[i-1][j-1] 再加一次操作。边界 dp[i][0]=i 表示全部删除，dp[0][j]=j 表示从空串逐个插入，不能像 LCS 那样全设为 0。这样每个更长前缀都由已解决的较短前缀推出，时间与当前实现空间均为 $O(mn)$；只求距离时也可以用滚动数组压缩空间。

</div>

<div class="callout problem" markdown="1">


#### 分割等和子集

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/partition-equal-subset-sum/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个 **只包含正整数** 的 **非空** 数组 `nums`。请你判断是否可以将这个数组分割成两个子集，使得两个子集的元素和相等。

**示例 1：**

```text
输入：nums = [1,5,11,5]
输出：true
解释：数组可以分割成 [1, 5, 5] 和 [11] 。
```

**示例 2：**

```text
输入：nums = [1,2,3,5]
输出：false
解释：数组不能分割成两个元素和相等的子集。
```

**提示：**

- `1 <= nums.length <= 200`
- `1 <= nums[i] <= 100`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def can_partition(nums):
    total = sum(nums)
    if total % 2:
        return False
    target = total // 2
    dp = [False] * (target + 1)
    dp[0] = True
    for x in nums:
        for cap in range(target, x - 1, -1):
            dp[cap] = dp[cap] or dp[cap - x]
    return dp[target]
```

```cpp
bool canPartition(vector<int>& nums) {
    int total = accumulate(nums.begin(), nums.end(), 0);
    if (total % 2) return false;
    int target = total / 2;
    vector<bool> dp(target + 1, false);
    dp[0] = true;
    for (int x : nums) {
        for (int cap = target; cap >= x; --cap)
            dp[cap] = dp[cap] || dp[cap - x];
    }
    return dp[target];
}
```

</div>

#### 分析

两个子集和相等意味着每一部分都等于总和的一半，因此总和为奇数可以直接判为不可能，剩下就变成能否从这些数中选出若干个，恰好凑出 target。dp[cap] 表示当前已处理元素能否凑出 cap，dp[0]=True 是不选任何元素的起点；每处理一个 x，用 dp[cap-x] 尝试扩展新的可达和。容量必须从大到小遍历，使读到的 dp[cap-x] 仍然属于处理 x 之前的状态，若正序更新，就可能把刚用过 x 的结果再次用于本轮，错误地允许重复使用同一个元素。设目标和为 S，时间为 $O(nS)$，空间为 $O(S)$，这是按数值大小计量的伪多项式算法。

</div>

## 图：DFS、BFS 与拓扑排序



图中的边可能让搜索绕回已经访问过的节点，因此与树遍历相比，首先要解决重复访问和环的问题。DFS 沿着一条路径不断深入，适合把一个连通区域全部标记出来；BFS 用队列按离起点的步数一层层推进，在每条边代价相同的情况下，第一次发现节点就已经通过最少的边到达它。拓扑排序处理的则是有向依赖：先取出没有前置要求的节点，删除它们对后续节点的依赖影响，再继续处理新的零入度节点。三者关注的信息不同，visited 表示是否访问过，dist 表示最短步数，indegree 表示尚未满足的依赖数量，不能把它们当作可以随意互换的模板变量；选方法前应先判断题目到底是在求连通性、距离还是合法的依赖顺序。


<div class="callout problem" markdown="1">


#### 岛屿数量

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/number-of-islands/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个由 `'1'`（陆地）和 `'0'`（水）组成的的二维网格，请你计算网格中岛屿的数量。

岛屿总是被水包围，并且每座岛屿只能由水平方向和/或竖直方向上相邻的陆地连接形成。

此外，你可以假设该网格的四条边均被水包围。

**示例 1：**

```text
输入：grid = [
  ['1','1','1','1','0'],
  ['1','1','0','1','0'],
  ['1','1','0','0','0'],
  ['0','0','0','0','0']
]
输出：1
```

**示例 2：**

```text
输入：grid = [
  ['1','1','0','0','0'],
  ['1','1','0','0','0'],
  ['0','0','1','0','0'],
  ['0','0','0','1','1']
]
输出：3
```

**提示：**

- `m == grid.length`
- `n == grid[i].length`
- `1 <= m, n <= 300`
- `grid[i][j]` 的值为 `'0'` 或 `'1'`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def num_islands(grid):
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])
    ans = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != "1":
                continue
            ans += 1
            stack = [(r, c)]
            grid[r][c] = "0"
            while stack:
                x, y = stack.pop()
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < rows and 0 <= ny < cols and grid[nx][ny] == "1":
                        grid[nx][ny] = "0"
                        stack.append((nx, ny))
    return ans
```

```cpp
int numIslands(vector<vector<char>>& grid) {
    if (grid.empty()) return 0;
    int m = grid.size(), n = grid[0].size(), ans = 0;
    int dirs[5] = {1, 0, -1, 0, 1};
    for (int r = 0; r < m; ++r) {
        for (int c = 0; c < n; ++c) {
            if (grid[r][c] != '1') continue;
            ++ans;
            stack<pair<int, int>> st;
            st.push({r, c});
            grid[r][c] = '0';
            while (!st.empty()) {
                auto [x, y] = st.top(); st.pop();
                for (int d = 0; d < 4; ++d) {
                    int nx = x + dirs[d], ny = y + dirs[d + 1];
                    if (nx >= 0 && nx < m && ny >= 0 && ny < n &&
                        grid[nx][ny] == '1') {
                        grid[nx][ny] = '0';
                        st.push({nx, ny});
                    }
                }
            }
        }
    }
    return ans;
}
```

</div>

#### 分析

扫描网格时，每发现一个尚未访问的陆地格子，就说明遇到一座尚未计数的岛，答案加一，并从这里用显式栈把四方向连通的陆地全部标记。关键是入栈时立刻把陆地改成水，而不是等弹出时才改，这样相邻节点不会反复把同一格加入栈；整块区域被消除后，后续外层扫描也不会重复计数。本题只计算上下左右相邻，不把对角线视为连接。每个格子被扫描，陆地至多入栈一次，因此时间为 $O(RC)$，栈最坏占 $O(RC)$ 空间；代码会修改输入，若要求保留原网格，需要另设 visited，显式栈则避免了深递归的调用深度问题。

</div>

<div class="callout problem" markdown="1">


**模板任务**：给定邻接表形式的无权图和起点 start，返回从 start 到各可达节点的最少边数映射。起点距离为 0，不可达节点不出现在返回映射中；有向图按给定边方向移动。

**示例**：graph = {0: [1], 1: [2], 2: []}，start = 0 → {0: 0, 1: 1, 2: 2}。

#### 参考解答

<div class="code-tabs" markdown="1">

```python
from collections import deque

def bfs_distance(graph, start):
    dist = {start: 0}
    q = deque([start])
    while q:
        node = q.popleft()
        for nei in graph[node]:
            if nei not in dist:
                dist[nei] = dist[node] + 1
                q.append(nei)
    return dist
```

```cpp
unordered_map<int, int> bfsDistance(
    unordered_map<int, vector<int>>& graph, int start) {
    unordered_map<int, int> dist;
    queue<int> q;
    dist[start] = 0;
    q.push(start);
    while (!q.empty()) {
        int node = q.front(); q.pop();
        for (int nei : graph[node]) {
            if (!dist.count(nei)) {
                dist[nei] = dist[node] + 1;
                q.push(nei);
            }
        }
    }
    return dist;
}
```

</div>

#### 分析

队列保证距离较小的节点先被扩展：起点距离为 0，从距离 d 的节点首次发现邻居时，就可以把邻居距离设为 d+1，因为任何更短路径都应经过更早一层，并已在此前被处理。dist 同时充当访问标记，发现时立即写入并入队，避免一个节点通过不同邻居重复入队。这里计算的是每条边代价都相同的最短边数；若边权不同，先到不一定更短，不能直接使用同一结论。以邻接表表示图时，最坏时间为 $O(V+E)$，距离表和队列空间为 $O(V)$；当前 Python 只在返回字典中保存可达节点，不可达节点不会自动获得一个有限距离。

</div>

<div class="callout problem" markdown="1">


#### 课程表

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/course-schedule/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

你这个学期必须选修 `numCourses` 门课程，记为 `0` 到 `numCourses - 1`。

在选修某些课程之前需要一些先修课程。 先修课程按数组 `prerequisites` 给出，其中 `prerequisites[i] = [a_i, b_i]`，表示如果要学习课程 `a_i` 则 **必须** 先学习课程 `b_i`。

- 例如，先修课程对 `[0, 1]` 表示：想要学习课程 `0`，你需要先完成课程 `1`。

请你判断是否可能完成所有课程的学习？如果可以，返回 `true`；否则，返回 `false`。

**示例 1：**

```text
输入：numCourses = 2, prerequisites = [[1,0]]
输出：true
解释：总共有 2 门课程。学习课程 1 之前，你需要完成课程 0 。这是可能的。
```

**示例 2：**

```text
输入：numCourses = 2, prerequisites = [[1,0],[0,1]]
输出：false
解释：总共有 2 门课程。学习课程 1 之前，你需要先完成课程 0 ；并且学习课程 0 之前，你还应先完成课程 1 。这是不可能的。
```

**提示：**

- `1 <= numCourses <= 2000`
- `0 <= prerequisites.length <= 5000`
- `prerequisites[i].length == 2`
- `0 <= a_i, b_i < numCourses`
- `prerequisites[i]` 中的所有课程对 **互不相同**

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
from collections import deque

def can_finish(num_courses, prerequisites):
    graph = [[] for _ in range(num_courses)]
    indegree = [0] * num_courses
    for course, pre in prerequisites:
        graph[pre].append(course)
        indegree[course] += 1
    q = deque(i for i, d in enumerate(indegree) if d == 0)
    taken = 0
    while q:
        node = q.popleft()
        taken += 1
        for nei in graph[node]:
            indegree[nei] -= 1
            if indegree[nei] == 0:
                q.append(nei)
    return taken == num_courses
```

```cpp
bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
    vector<vector<int>> graph(numCourses);
    vector<int> indegree(numCourses, 0);
    for (auto& p : prerequisites) {
        int course = p[0], pre = p[1];
        graph[pre].push_back(course);
        ++indegree[course];
    }
    queue<int> q;
    for (int i = 0; i < numCourses; ++i)
        if (indegree[i] == 0) q.push(i);
    int taken = 0;
    while (!q.empty()) {
        int node = q.front(); q.pop();
        ++taken;
        for (int nei : graph[node])
            if (--indegree[nei] == 0) q.push(nei);
    }
    return taken == numCourses;
}
```

</div>

#### 分析

先把先修关系 pre→course 建成有向边，入度表示当前课程还有多少先修课程尚未完成。所有入度为 0 的课程都可以立即学习，出队后相当于删除它的出边，因此把后续课程入度逐个减一；某门课降到 0 时才进入队列。若最终处理了所有节点，就得到了满足全部依赖的顺序；若仍有节点未处理，它们的剩余依赖中存在有向环，无法找到新的起点。未处理节点可能是环上的课程，也可能只是被环阻塞的后续课程，不能一概认为它们都在环内。建图与扫描时间为 $O(V+E)$，包含邻接表的额外空间为 $O(V+E)$，无先修要求的孤立课程也必须纳入初始队列。

</div>

## 并查集



并查集用一片父指针森林表示若干互不相交的集合，每个集合的根节点就是它的代表。判断两个元素是否连通，只需比较它们最终找到的根；合并两个集合，则把一个根挂到另一个根下面，而不是修改集合中的每个元素。为了防止树越来越高，路径压缩会在查询时让经过的节点更靠近根，按大小合并则优先把较小的树挂到较大的树下，两种优化配合后，大量操作的均摊代价非常接近常数。它适合连接关系不断加入、需要反复判断是否属于同一连通分量的问题，但只记录集合关系，不保存两个节点之间的具体路径，也不适合直接处理任意删边；尤其在有向图中，仅仅连通并不等于存在所需方向的可达路径。


<div class="callout problem" markdown="1">

### 模板

**模板任务**：维护编号为 0 到 n-1 的 n 个元素，支持 find 查询所在集合、union/unite 合并两个集合，并维护当前连通分量数。两个元素本就连通时，合并操作返回 False；否则合并并返回 True。

**示例**：n = 3；合并 (0, 1) 返回 True，分量数变为 2；再次合并返回 False。

#### 参考解答

<div class="code-tabs" markdown="1">

```python
class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n
        self.components = n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]  # 路径压缩
            x = self.parent[x]
        return x

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        self.components -= 1
        return True
```

```cpp
struct UnionFind {
    vector<int> parent, sz;
    int components;

    UnionFind(int n) : parent(n), sz(n, 1), components(n) {
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        if (parent[x] != x) parent[x] = find(parent[x]);
        return parent[x];
    }

    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (sz[a] < sz[b]) swap(a, b);
        parent[b] = a;
        sz[a] += sz[b];
        --components;
        return true;
    }
};
```

</div>

#### 分析

parent 保存父节点，根节点满足 parent[x]==x，find 沿父指针找到集合代表，并顺便压缩路径；Python 版本通过指向祖父节点逐步缩短路径，C++ 版本递归后直接连到根。union 先比较两个根，相同说明本来就在同一集合中，无需合并，也不能减少 components；不同则把小集合的根接到大集合根下，再更新大小和集合数。数组 size 只在根处有集合大小的意义，非根节点上的旧值不应当作当前集合规模使用。初始化时间与空间为 $O(n)$，两种优化配合后的单次操作均摊为 $O(\alpha(n))$；返回 False 可检测无向图加边产生的环，但不能直接代替有向图的环检测。

---

</div>

## 最短路径：Dijkstra



Dijkstra 维护起点到各节点的当前最短距离估计，每轮从最小堆中取出距离最小的候选，并尝试用它改善邻居的距离，这个更新过程称为松弛。它能放心优先处理最近节点，是因为边权非负，任何绕经更远节点的路径都不可能再把已经确定的距离变得更短；存在负权边时，这个依据就不成立。堆中不必原地修改旧候选，发现更短距离后直接加入新候选即可，弹出时再跳过与当前 dist 不一致的过期记录。与 BFS 每次推进一条等价的边不同，Dijkstra 按累计距离推进，因此适用于各条边代价不同但均非负的图；建模时还应明确方向、起点和不可达节点的表示方式。


<div class="callout problem" markdown="1">

### 模板

**模板任务**：给定邻接表形式的非负权图和起点，计算起点到所有节点的最短路径长度。边项为 (邻居, 权重)，起点距离为 0。Python 返回可达节点的距离映射，不包含不可达节点；C++ 返回距离数组，不可达节点保留无穷大标记。出现负权边时不适用该模板。

**示例**：Python：graph = {0: [(1, 2), (2, 7)], 1: [(2, 1)], 2: []}，start = 0 → {0: 0, 1: 2, 2: 3}；C++ 对应距离数组为 [0, 2, 3]。

#### 参考解答

<div class="code-tabs" markdown="1">

```python
import heapq
from math import inf

def dijkstra(graph, start):
    # graph[u] = [(v, weight), ...]
    dist = {start: 0}
    heap = [(0, start)]
    while heap:
        d, u = heapq.heappop(heap)
        if d != dist.get(u, inf):
            continue  # 过期堆元素
        for v, weight in graph.get(u, []):
            nd = d + weight
            if nd < dist.get(v, inf):
                dist[v] = nd
                heapq.heappush(heap, (nd, v))
    return dist
```

```cpp
vector<long long> dijkstra(
    int n, vector<vector<pair<int, int>>>& graph, int start) {
    const long long INF = LLONG_MAX / 4;
    vector<long long> dist(n, INF);
    using State = pair<long long, int>;
    priority_queue<State, vector<State>, greater<State>> pq;
    dist[start] = 0;
    pq.push({0, start});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d != dist[u]) continue; // 过期状态
        for (auto [v, w] : graph[u]) {
            long long nd = d + w;
            if (nd < dist[v]) {
                dist[v] = nd;
                pq.push({nd, v});
            }
        }
    }
    return dist;
}
```

</div>

#### 分析

dist 记录目前找到的最短距离，最小堆按距离取出候选，并对所有出边尝试 nd=d+weight；只有严格变短才更新并入堆。一个节点可能多次得到更好候选，旧记录仍留在堆中，因此弹出时必须比较 d 与最新 dist，不一致就跳过，避免重复扫描旧路径。非负边权保证当前最小且未过期的距离可以确定下来，这是算法正确性的关键。对于简单图，常用时间界为 $O((V+E)\log(V+1))$；这份允许重复候选的实现堆最坏可达 $O(E)$，更一般可按 $O(V+E\log(E+1))$ 分析，除输入图外空间为 $O(V+E)$。Python 不保存不可达点，C++ 则保留 INF，二者返回形式不同。

</div>

## 分治、归并排序与快速选择



分治先把大问题拆成更小的同类问题，再利用子问题的结果完成当前任务，但不同算法对“拆完之后做什么”的要求并不相同。归并排序必须把左右两半都排好，再线性合并成整体有序结果，因此每层处理全部元素，总共有对数层；快速选择只关心某个排序位置的值，划分后只需继续搜索包含目标位置的一侧，不必把另外一侧排好。后者的效率来自主动放弃与目标无关的排序工作，而不是划分操作本身特别便宜。理解实现时要明确子区间采用闭区间还是左闭右开区间、划分后边界分别代表什么，以及重复值如何保证指针继续前进；随机选择枢轴只能改善期望表现，并不能消除最坏情况。


<div class="callout problem" markdown="1">


**附件未包含该题原文，以下为题意说明。**

**题面（概述）**：给定整数数组，将所有元素按非递减顺序排列并保留重复值。此处演示归并排序：Python 返回排序后的列表，C++ 模板直接修改传入的数组。

**示例**：[3, 1, 2, 1] → [1, 1, 2, 3]。

[LeetCode 912 原题](https://leetcode.com/problems/sort-an-array/)

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def merge_sort(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])
    right = merge_sort(nums[mid:])
    i = j = 0
    merged = []
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged
```

```cpp
void mergeSort(vector<int>& a, int left, int right) {
    if (right - left <= 1) return;
    int mid = left + (right - left) / 2;
    mergeSort(a, left, mid);
    mergeSort(a, mid, right);
    vector<int> tmp;
    int i = left, j = mid;
    while (i < mid && j < right) {
        if (a[i] <= a[j]) tmp.push_back(a[i++]);
        else tmp.push_back(a[j++]);
    }
    while (i < mid) tmp.push_back(a[i++]);
    while (j < right) tmp.push_back(a[j++]);
    copy(tmp.begin(), tmp.end(), a.begin() + left);
}
```

</div>

#### 分析

把数组不断分成左右两半，直到长度不超过 1 时天然有序，再从两段已排序序列的开头不断取较小元素，就能线性合并成更长的有序段。一侧耗尽后，另一侧剩余部分可以直接接到结果后面；相等时优先取左侧，保证原来相同元素的相对次序不变，因此归并排序是稳定的。每一层合并总共处理 n 个元素，递归层数为对数级，总时间为 $O(n\log n)$。Python 返回新的列表并通过切片划分，C++ 使用左闭右开区间并写回原数组，两者峰值辅助空间均为 $O(n)$，另有 $O(\log n)$ 递归栈，但不应把各层先后释放的临时空间重复累加成峰值。

</div>

<div class="callout problem" markdown="1">


#### 数组中的第K个最大元素

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/kth-largest-element-in-an-array/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定整数数组 `nums` 和整数 `k`，请返回数组中第 `k` 个最大的元素。

请注意，你需要找的是数组排序后的第 `k` 个最大的元素，而不是第 `k` 个不同的元素。

你必须设计并实现时间复杂度为 `O(n)` 的算法解决此问题。

**示例 1:**

```text
输入: [3,2,1,5,6,4], k = 2
输出: 5
```

**示例 2:**

```text
输入: [3,2,3,1,2,4,5,5,6], k = 4
输出: 4
```

**提示：**

- `1 <= k <= nums.length <= 10⁵`
- `-10⁴ <= nums[i] <= 10⁴`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
import random

def find_kth_largest(nums, k):
    target = len(nums) - k
    left, right = 0, len(nums) - 1
    while left <= right:
        pivot = nums[random.randint(left, right)]
        i, j = left, right
        while i <= j:
            while nums[i] < pivot:
                i += 1
            while nums[j] > pivot:
                j -= 1
            if i <= j:
                nums[i], nums[j] = nums[j], nums[i]
                i += 1
                j -= 1
        if target <= j:
            right = j
        elif target >= i:
            left = i
        else:
            return nums[target]
    return nums[target]
```

```cpp
int findKthLargest(vector<int>& nums, int k) {
    int target = (int)nums.size() - k;
    int left = 0, right = (int)nums.size() - 1;
    mt19937 rng(random_device{}());
    while (left <= right) {
        uniform_int_distribution<int> pick(left, right);
        int pivot = nums[pick(rng)];
        int i = left, j = right;
        while (i <= j) {
            while (nums[i] < pivot) ++i;
            while (nums[j] > pivot) --j;
            if (i <= j) swap(nums[i++], nums[j--]);
        }
        if (target <= j) right = j;
        else if (target >= i) left = i;
        else return nums[target];
    }
    return nums[target];
}
```

</div>

#### 分析

第 k 大元素等于升序排序后下标 n-k 处的值，因此先把问题转成寻找固定 target，再用枢轴把当前区间划为偏小与偏大的两部分。划分结束后，若 target<=j 就只保留左段，若 target>=i 就只保留右段；若落在两者之间，目标位置已经处于等于枢轴的中间区域，可以直接返回，不必继续把整个数组排好。相等值也要交换后推进两指针，否则重复元素会让循环停滞。随机枢轴让期望时间为 $O(n)$，但连续不平衡划分时最坏仍为 $O(n^2)$；当前实现使用迭代和原地交换，辅助空间为 $O(1)$，会改变输入顺序，且重复值仍按各自出现次数参与排名。

---

</div>

## 位运算与数学



位运算题通常是把整数看成一组独立的二进制位，再利用某种代数性质把全局统计压缩成少量状态。异或满足相同数抵消且与顺序无关，因此可以从成对出现的数中留下唯一的数；n & (n-1) 每次恰好清除最低位的 1，使统计工作与置位数量直接相关。数学题也常通过等价变换减少运算，例如用最大公约数计算最小公倍数，或把指数拆成二进制位，通过连续平方计算幂。这里需要区分算法公式在数学上成立和代码在机器上安全：Python 整数支持任意精度，C++ 整数却有固定范围，负数的位表示、取负的边界和中间乘法溢出都应根据输入约束单独检查。


<div class="callout problem" markdown="1">


#### 只出现一次的数字

<p class="problem-source"><span>简单</span><a href="https://leetcode.cn/problems/single-number/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给你一个 **非空** 整数数组 `nums`，除了某个元素只出现一次以外，其余每个元素均出现两次。找出那个只出现了一次的元素。

你必须设计并实现线性时间复杂度的算法来解决此问题，且该算法只使用常量额外空间。

**示例 1：**

**输入：**nums = [2,2,1]

**输出：**1

**示例 2：**

**输入：**nums = [4,1,2,1,2]

**输出：**4

**示例 3：**

**输入：**nums = [1]

**输出：**1

**提示：**

- `1 <= nums.length <= 3 * 10⁴`
- `-3 * 10⁴ <= nums[i] <= 3 * 10⁴`
- 除了某个元素只出现一次以外，其余每个元素均出现两次。

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def single_number(nums):
    ans = 0
    for x in nums:
        ans ^= x
    return ans
```

```cpp
int singleNumber(vector<int>& nums) {
    int ans = 0;
    for (int x : nums) ans ^= x;
    return ans;
}
```

</div>

#### 分析

异或满足交换律和结合律，并且相同数异或为 0、0 与任意数异或仍为该数，因此把所有元素依次异或后，每个成对出现的数都会抵消，最终只留下那个出现一次的数。ans 从 0 开始，使第一个元素可以直接进入累计过程，也无需关心相同元素是否相邻或数组是否有序。这个压缩成立的条件十分具体：除目标外的其他数都恰好出现两次，且目标只有一个；若改为其他数出现三次或有两个单独元素，不能直接返回整体异或值。按固定宽度整数模型，时间为 $O(n)$，额外空间为 $O(1)$，Python 超大整数的单次位运算成本还与位数有关。

</div>

<div class="callout problem" markdown="1">


#### 位1的个数

<p class="problem-source"><span>简单</span><a href="https://leetcode.cn/problems/number-of-1-bits/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

给定一个正整数 `n`，编写一个函数，获取一个正整数的二进制形式并返回其二进制表达式中 设置位 的个数（也被称为[汉明重量](https://baike.baidu.com/item/%E6%B1%89%E6%98%8E%E9%87%8D%E9%87%8F)）。

**示例 1：**

```text
输入：n = 11
输出：3
解释：输入的二进制串 1011 中，共有 3 个设置位。
```

**示例 2：**

```text
输入：n = 128
输出：1
解释：输入的二进制串 10000000 中，共有 1 个设置位。
```

**示例 3：**

```text
输入：n = 2147483645
输出：30
解释：输入的二进制串 1111111111111111111111111111101 中，共有 30 个设置位。
```

**提示：**

- `1 <= n <= 2³¹ - 1`

**进阶**：

- 如果多次调用这个函数，你将如何优化你的算法？

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def hamming_weight(n):
    count = 0
    while n:
        n &= n - 1  # 清除最低位的 1
        count += 1
    return count
```

```cpp
int hammingWeight(uint32_t n) {
    int count = 0;
    while (n) {
        n &= (n - 1);
        ++count;
    }
    return count;
}
```

</div>

#### 分析

对非零整数 n，n-1 会把最低位的 1 改为 0，并把它右侧原本的 0 全部变成 1，因此 n&(n-1) 恰好只清除 n 中最低位的一个 1。不断重复直到 n 为 0，循环次数就等于原数的置位数量，而不是必须逐位扫描整个二进制宽度。以 12 的二进制 1100 为例，先变成 1000，再变成 0，共计两个 1。设置位数为 b，固定宽度模型下时间为 $O(b)$、额外空间为 $O(1)$，32 位输入最多循环 32 次。Python 模板要求非负整数，不能直接传入负数套用无限精度的符号表示；若题意要求固定宽度，应先按约定得到对应的无符号位模式。

</div>

<div class="callout problem" markdown="1">


**模板任务**：给定两个整数 a、b，求最小非负公倍数。约定其中任意一个为 0 时返回 0，非零时可借助最大公约数计算；C++ 仍需保证中间运算与结果不溢出。

**示例**：a = 6，b = 8 → 24；a = 0，b = 8 → 0。

#### 参考解答

<div class="code-tabs" markdown="1">

```python
from math import gcd

def lcm(a, b):
    if a == 0 or b == 0:
        return 0
    return abs(a // gcd(a, b) * b)
```

```cpp
long long lcmSafe(long long a, long long b) {
    if (a == 0 || b == 0) return 0;
    return llabs(a / gcd(a, b) * b);
}
```

</div>

#### 分析

两个非零整数的最小公倍数满足 lcm(a,b)=\lvert ab\rvert/gcd(a,b)，而 gcd 可以用欧几里得算法反复把 (a,b) 化为 (b,a mod b)，直到余数为 0。代码把乘法改写为先用 a 除以最大公约数再乘 b，因为这个除法必然整除，同时能减小中间乘积；只要任一参数为 0，就直接按约定返回 0，避免 (0,0) 时除以 gcd(0,0)。按常见整数模型，gcd 的步骤数为对数级，额外空间为常数级。需要注意“先除后乘”只是降低溢出风险，不是保证结果可表示；C++ 若乘积或取绝对值超出 long long 范围仍然不安全，Python 则使用任意精度整数并承担相应的大整数运算成本。

</div>

<div class="callout problem" markdown="1">


#### Pow(x, n)

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/powx-n/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

实现 [pow(*x*, *n*)](https://www.cplusplus.com/reference/valarray/pow/)，即计算 `x` 的整数 `n` 次幂函数（即，`xⁿ`）。

**示例 1：**

```text
输入：x = 2.00000, n = 10
输出：1024.00000
```

**示例 2：**

```text
输入：x = 2.10000, n = 3
输出：9.26100
```

**示例 3：**

```text
输入：x = 2.00000, n = -2
输出：0.25000
解释：2^-2 = 1/2^2 = 1/4 = 0.25
```

**提示：**

- `-100.0 < x < 100.0`
- `-2³¹ <= n <= 2³¹-1`
- `n` 是一个整数
- 要么 `x` 不为零，要么 `n > 0`。
- `-10⁴ <= xⁿ <= 10⁴`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
def my_pow(x, n):
    if n < 0:
        x = 1 / x
        n = -n
    ans = 1
    while n:
        if n & 1:
            ans *= x
        x *= x
        n >>= 1
    return ans
```

```cpp
double myPow(double x, long long n) {
    if (n < 0) {
        x = 1.0 / x;
        n = -n;
    }
    double ans = 1.0;
    while (n > 0) {
        if (n & 1LL) ans *= x;
        x *= x;
        n >>= 1;
    }
    return ans;
}
```

</div>

#### 分析

把非负指数写成二进制，例如 13=8+4+1，就只需把对应的 x 的 1、4、8 次幂相乘。循环中 x 每轮平方，依次代表原底数的 1、2、4、8 次幂，n 的最低位决定当前这一项是否乘入 ans，随后右移指数继续处理下一位，因此不必做 \lvert n\rvert 次乘法。负指数先把底数取倒数并转成正指数，零指数则直接返回初始值 1。固定精度模型下时间为 $O(\log(\lvert n\rvert+1))$，额外空间为 $O(1)$；当前 C++ 参数已使用 long long，可覆盖原题的 32 位指数，但若扩展到 LLONG_MIN，直接取负仍会溢出，浮点误差与溢出也需遵循题目范围。

</div>

## 设计题：LRU Cache



LRU 缓存同时要求快速查找和快速维护使用先后顺序，单靠数组或链表只能顾好其中一边。哈希表负责按 key 平均 $O(1)$ 定位节点，双向链表负责把任意已知节点在 $O(1)$ 时间移到最近使用的一端，并从另一端删除最久未使用的节点。这里的“使用”既包括成功读取，也包括写入和更新，因此缓存命中后不能只返回值，还必须调整顺序；容量超限时淘汰的也不是最早插入的项，而是距离上一次访问最久的项。实现的核心不变量是哈希表和链表始终表示同一批缓存项，插入、移动和删除之后都要保持两者一致；Python 的 OrderedDict 已封装了这种有序映射行为，C++ 则可以用 list 配合保存迭代器的 unordered_map 实现。

<div class="callout problem" markdown="1">

### 代码实现

#### LRU 缓存

<p class="problem-source"><span>中等</span><a href="https://leetcode.cn/problems/lru-cache/" target="_blank" rel="noopener noreferrer">查看官方原题 ↗</a></p>

<div class="problem-statement" markdown="1">

请你设计并实现一个满足 [LRU (最近最少使用) 缓存](https://baike.baidu.com/item/LRU) 约束的数据结构。

实现 `LRUCache` 类：

- `LRUCache(int capacity)` 以 **正整数** 作为容量 `capacity` 初始化 LRU 缓存
- `int get(int key)` 如果关键字 `key` 存在于缓存中，则返回关键字的值，否则返回 `-1`。
- `void put(int key, int value)` 如果关键字 `key` 已经存在，则变更其数据值 `value`；如果不存在，则向缓存中插入该组 `key-value`。如果插入操作导致关键字数量超过 `capacity`，则应该 **逐出** 最久未使用的关键字。

函数 `get` 和 `put` 必须以 `O(1)` 的平均时间复杂度运行。

**示例：**

```text
输入
["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]
[[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]
输出
[null, null, null, 1, null, -1, null, -1, 3, 4]

解释
LRUCache lRUCache = new LRUCache(2);
lRUCache.put(1, 1); // 缓存是 {1=1}
lRUCache.put(2, 2); // 缓存是 {1=1, 2=2}
lRUCache.get(1);    // 返回 1
lRUCache.put(3, 3); // 该操作会使得关键字 2 作废，缓存是 {1=1, 3=3}
lRUCache.get(2);    // 返回 -1 (未找到)
lRUCache.put(4, 4); // 该操作会使得关键字 1 作废，缓存是 {4=4, 3=3}
lRUCache.get(1);    // 返回 -1 (未找到)
lRUCache.get(3);    // 返回 3
lRUCache.get(4);    // 返回 4
```

**提示：**

- `1 <= capacity <= 3000`
- `0 <= key <= 10000`
- `0 <= value <= 10⁵`
- 最多调用 `2 * 10⁵` 次 `get` 和 `put`

</div>

#### 参考解答

<div class="code-tabs" markdown="1">

```python
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.data = OrderedDict()

    def get(self, key):
        if key not in self.data:
            return -1
        self.data.move_to_end(key)  # 移到最近使用端
        return self.data[key]

    def put(self, key, value):
        if key in self.data:
            self.data.move_to_end(key)
        self.data[key] = value
        if len(self.data) > self.capacity:
            self.data.popitem(last=False)  # 删除最久未使用项
```

```cpp
class LRUCache {
    int capacity;
    list<pair<int, int>> items; // front 最近使用，back 最久未使用
    unordered_map<int, list<pair<int, int>>::iterator> pos;

public:
    explicit LRUCache(int cap) : capacity(cap) {}

    int get(int key) {
        auto it = pos.find(key);
        if (it == pos.end()) return -1;
        items.splice(items.begin(), items, it->second);
        return it->second->second;
    }

    void put(int key, int value) {
        auto it = pos.find(key);
        if (it != pos.end()) {
            it->second->second = value;
            items.splice(items.begin(), items, it->second);
            return;
        }
        items.push_front({key, value});
        pos[key] = items.begin();
        if ((int)items.size() > capacity) {
            int oldKey = items.back().first;
            pos.erase(oldKey);
            items.pop_back();
        }
    }
};
```

</div>

#### 分析

Python 用 OrderedDict 的顺序表示新旧，把命中的键移动到末尾作为最近使用，超限时从开头弹出最旧项；C++ 则把链表头部作为最近使用端，通过哈希表保存的迭代器直接定位并 splice 到头部，从尾部淘汰。两种实现的方向不同，但都保证成功读取和更新已有键会刷新使用顺序，读取不存在的键只返回 -1，不改变缓存。淘汰时必须同步从链表与索引删除同一项，否则会留下失效迭代器或错误命中。按哈希平均复杂度，每次 get、put 为 $O(1)$，容量为 C 时空间为 $O(C)$；当前写法在容量为 0 时插入后立即淘汰，最终仍保持为空，负容量则不在约定范围内。

---

</div>

## 两套题单的知识点映射

下表按常见题单分类列出代表题目，方便从题目名称反查应练的模式。题目在不同版本的题单中可能有调整，最终以
LeetCode 页面为准。

<div class="table-scroll" role="region" aria-label="知识点对照表" tabindex="0" markdown="1">

| 知识点 | Hot 100 常见代表题 | Interview 150 常见代表题 | 优先掌握的模板 |
| --- | --- | --- | --- |
| 数组与哈希表 | 两数之和、字母异位词分组、最长连续序列 | 有效字母异位词、两数之和、赎金信 | 哈希计数、查补数、集合 |
| 前缀和 | 和为 K 的子数组、除自身以外数组的乘积 | 除自身以外数组的乘积、区域和查询 | 前缀和、前缀和频次 |
| 双指针 | 三数之和、盛最多水的容器、接雨水 | 验证回文串、两数之和 II、三数之和 | 左右指针、快慢指针 |
| 滑动窗口 | 无重复字符的最长子串、最小覆盖子串 | 最小长度子数组、最长重复字符替换 | 固定窗口、动态窗口 |
| 矩阵 | 矩阵置零、旋转图像、螺旋矩阵 | 矩阵置零、螺旋矩阵、搜索二维矩阵 | 边界收缩、原地转置 |
| 栈 / 单调栈 | 有效括号、每日温度、柱状图最大矩形 | 有效括号、简化路径、逆波兰表达式 | 普通栈、单调栈 |
| 二分查找 | 搜索旋转排序数组、在排序数组中查找元素 | 搜索插入位置、搜索旋转数组、寻找峰值 | lower_bound、答案二分 |
| 链表 | 反转链表、环形链表、相交链表、合并 K 个链表 | 删除倒数第 N 个节点、两两交换节点、LRU | dummy、快慢指针、指针反转 |
| 二叉树 DFS | 最大深度、直径、翻转二叉树、路径总和 | 对称二叉树、平衡二叉树、路径总和 | 递归返回值、前中后序 |
| 二叉树 BFS | 二叉树层序遍历、右视图 | 层序遍历、锯齿形层序遍历 | 队列逐层处理 |
| BST | 验证 BST、二叉搜索树中第 K 小元素 | 验证 BST、BST 最近公共祖先 | 上下界、中序递增 |
| Trie | 实现 Trie、单词搜索 II | 实现 Trie、添加与搜索单词 | 前缀节点、终止标记 |
| 回溯 | 子集、全排列、组合总和、括号生成 | 电话号码组合、组合、子集、N 皇后 | path + start/used + 撤销 |
| 堆 | 数组中的第 K 个最大元素、前 K 个高频元素 | 数组中的第 K 个最大元素、数据流中位数 | 小根堆 / 双堆 |
| 区间 | 合并区间、插入区间、无重叠区间 | 合并区间、插入区间、用最少数量的箭引爆气球 | 排序后扫描 |
| 贪心 | 跳跃游戏、跳跃游戏 II、买卖股票 | 跳跃游戏、加油站、分发糖果 | 最远可达、局部最优证明 |
| 一维 DP | 爬楼梯、打家劫舍、零钱兑换、最长递增子序列 | 爬楼梯、打家劫舍、零钱兑换、单词拆分 | 状态定义与转移 |
| 二维 DP | 最长公共子序列、编辑距离、不同路径 | 最小路径和、编辑距离、分割等和子集 | 二维状态、滚动数组 |
| 图 DFS / BFS | 岛屿数量、腐烂的橘子、克隆图 | 图的连通性、岛屿数量、最短无权路径 | visited、队列、网格遍历 |
| 拓扑排序 | 课程表 | 课程表、课程表 II | 入度 + 队列 |
| 并查集 | 冗余连接等连通性变体 | 图是否为树、连通分量类题目 | 路径压缩、按秩合并 |
| 位运算 | 只出现一次的数字、位 1 的个数 | 只出现一次的数字、颠倒二进制位 | XOR、`n & (n-1)` |
| 数学 | 回文数、整数反转、Pow(x,n) | 回文数、整数平方根、Pow(x,n) | 模运算、快速幂、溢出检查 |
| 设计题 | LRU 缓存机制 | LRU 缓存、最小栈、随机集合 | 哈希表 + 链表 / 辅助结构 |

</div>


-   **数组原地操作**：移除元素、删除有序数组重复项、合并两个有序数组。重点是读写指针和覆盖顺序。
-   **字符串模拟**：整数转罗马数字、反转字符串中的单词、Z
    字形变换。先明确索引映射与空格边界。
-   **数学与模拟**：加一、平方根、快速幂。重点是溢出、负数和循环边界。
-   **分治**：排序链表、数组第 K 大。理解递归拆分与合并/partition
    的职责。
-   **多维
    DP**：编辑距离、最长公共子序列、买卖股票的不同限制版本。状态设计比背代码更重要。
-   **图问题**：先区分无权最短路、带非负权最短路、连通性、依赖关系，再选
    BFS、Dijkstra、并查集或拓扑排序。

---

## 附：常见 Python / C++ 语法提醒

<div class="table-scroll" role="region" aria-label="操作对照表" tabindex="0" markdown="1">

| 操作 | Python | C++ |
| --- | --- | --- |
| 字典不存在时取默认值 | `d.get(key, 0)` | `mp.count(key)` 或 `mp.find(key)` |
| 频次统计 | `Counter(nums)` | `unordered_map<int,int>` 循环计数 |
| 队列弹出队首 | `q.popleft()` | `q.front(); q.pop();` |
| 堆弹出最小值 | `heapq.heappop(h)` | 最小堆 `pq.top(); pq.pop();` |
| 排序二维数组按首元素 | `a.sort(key=lambda x: x[0])` | `sort(a.begin(), a.end(), cmp)` |
| 列表/向量末尾入栈 | `stack.append(x)` | `st.push_back(x)` |
| 取模 | `a % mod` | `a % mod` |
| 整除 | `a // b` | 整数 `/`（两边均为整数时） |
| 空值判断 | `if not node:` | `if (node == nullptr)` |
| 最大/最小值 | `max(a, b)` / `min(a, b)` | `max(a, b)` / `min(a, b)` |

</div>

---
title: "歐幾里得演算法與貝祖等式：不分解整數就能算出最大公因數"
subtitle: "從輾轉相除的正確性與對數級步數上界，走到線性組合最小正元素的存在與通解證明"
slug: "euclidean-algorithm-and-bezout"
lang: "zh-Hant"
date: "2026-12-08"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 02"
order: 2
summary: "嚴格證明歐幾里得演算法的正確性、終止性與 O(log min(|a|, |b|)) 步數上界，並以良序原則證明貝祖等式（Bézout's identity）與全部整數解結構。"
sources:
  - wiki/notes/euclidean-algorithm.md
  - wiki/notes/bezouts-identity.md
---

# 歐幾里得演算法與貝祖等式：不分解整數就能算出最大公因數

在上一篇《同餘運算》最後，我們留下了一個關鍵問題：什麼時候可以安全地把因子從同餘式兩邊「消去」？這取決於兩個整數之間有沒有大於 $1$ 的**公因數（common divisor）**。

如果用國小的質因數分解來求**最大公因數（greatest common divisor，記作 $\gcd(a, b)$）**，面對密碼學動輒數百位數的整數會直接卡死——事實上，大整數分解本身就是公鑰密碼學賴以維生的難題之一。而**歐幾里得演算法（Euclidean algorithm）**卻能完全不分解質因數，在極短時間內精確算出 $\gcd(a, b)$。

---

## 一、歐幾里得演算法（Euclidean Algorithm）

利用上一篇建立的**模運算（modulo operation）** $a \bmod b$，給定整數 $a, b$（$b \neq 0$），反覆執行替換：

$$
(a, b) \longleftarrow (b,\; a \bmod b)
$$

直到第二個數變為 $0$ 為止，最後一個非零餘數就是 $\gcd(a, b)$（基底情形：$\gcd(a, 0) = \lvert a \rvert$）。

### 為什麼這樣算一定對、而且一定會停？

> [!THEOREM] 定理 1：歐幾里得遞迴恆等式（$\gcd(a, b) = \gcd(b, a \bmod b)$）
> 對任意整數 $a, b$（$b \neq 0$），令 $a = qb + r$（$0 \le r < \lvert b \rvert$），則：
>
> $$
> \gcd(a, b) = \gcd(b, r)
> $$

> [!PROOF] 正確性與終止性證明（Correctness & Termination）
> 我們證明 $(a, b)$ 與 $(b, r)$ 擁有完全相同的公因數集合：
>
> $$
> \begin{aligned}
> d \mid a \;\land\; d \mid b &\implies d \mid (a - qb) = r &&\implies d \mid \gcd(b, r) \\
> d \mid b \;\land\; d \mid r &\implies d \mid (qb + r) = a &&\implies d \mid \gcd(a, b)
> \end{aligned}
> $$
>
> 因為兩組數的公因數集合完全一致，它們的最大公因數必然相等，故 $\gcd(a, b) = \gcd(b, r)$。
>
> 至於**終止性（termination）**：每一步產生的餘數序列嚴格遞減且非負：
>
> $$
> \lvert b \rvert = r_1 > r_2 > \dots \ge 0
> $$
>
> 嚴格遞減的非負整數序列只能有有限多項，必然在有限步後抵達 $r_k = 0$，此時輸出 $\gcd(r_{k-1}, 0) = r_{k-1}$。

---

## 二、為什麼只需要對數級步數：$O\bigl(\log \min(\lvert a \rvert, \lvert b \rvert)\bigr)$

歐幾里得演算法不只會停，而且快得驚人——即使面對 $2048$ 位元的整數，也只需要幾千步以內的除法，核心原因在於**餘數每兩步至少縮小為原本的一半以下**。

> [!THEOREM] 定理 2：兩步餘數減半與對數步數上界
> 設 $b \neq 0$，歐幾里得演算法最多在 $O\bigl(\log \min(\lvert a \rvert, \lvert b \rvert)\bigr)$ 步內終止。

> [!PROOF] 步數上界證明（Step Bound Proof）
> - **平凡情形（Trivial cases）：** 若 $b = 0$ 則 $0$ 步完成；若 $a = 0$ 或 $\lvert a \rvert = \lvert b \rvert$，第一步餘數即為 $0$，$1$ 步完成。
> - **交換情形（$0 < \lvert a \rvert < \lvert b \rvert$）：** 第一步除法為 $\lvert a \rvert = 0 \cdot \lvert b \rvert + \lvert a \rvert$，花 $1$ 步將數對換成 $(\lvert b \rvert, \lvert a \rvert)$。
>
> 因此在至多 $1$ 次交換後，可設 $\lvert a \rvert > \lvert b \rvert > 0$，並令 $r_0 = \lvert a \rvert > r_1 = \lvert b \rvert = \min(\lvert a \rvert, \lvert b \rvert) > 0$。對之後每一步除法 $r_i = q_{i+1} r_{i+1} + r_{i+2}$（其中 $0 \le r_{i+2} < r_{i+1}$），必定滿足 $r_{i+2} < \frac{1}{2} r_i$：
>
> - **情形 A（$r_{i+1} \le \frac{1}{2} r_i$）：** 因為餘數嚴格小於除數，立刻得到：
>   $$
>   r_{i+2} < r_{i+1} \le \frac{1}{2} r_i
>   $$
> - **情形 B（$r_{i+1} > \frac{1}{2} r_i$）：** 由 $r_{i+1} < r_i < 2 r_{i+1}$ 可知商只能是 $q_{i+1} = 1$，相減後得到：
>   $$
>   r_{i+2} = r_i - r_{i+1} < r_i - \frac{1}{2} r_i = \frac{1}{2} r_i
>   $$
>
> 反覆套用 $r_{i+2} < \frac{1}{2} r_i$，對任意尚未終止的整數 $k \ge 1$ 皆有：
>
> $$
> r_{2k+1} < \frac{r_1}{2^k} = \frac{\min(\lvert a \rvert, \lvert b \rvert)}{2^k}
> $$
>
> 令 $k = \lfloor \log_2 \min(\lvert a \rvert, \lvert b \rvert) \rfloor + 1 \ge 1$，則 $2^k > \min(\lvert a \rvert, \lvert b \rvert)$，迫使非負整數 $r_{2k+1} < 1$，即 $r_{2k+1} = 0$。故包含可能的初始交換在內，總步數不超過 $2k + 1 = O\bigl(\log \min(\lvert a \rvert, \lvert b \rvert)\bigr)$。

**手算範例：** 計算 $\gcd(48, 18)$：
1. $48 = 2 \cdot 18 + 12 \implies \gcd(48, 18) = \gcd(18, 12)$
2. $18 = 1 \cdot 12 + 6 \implies \gcd(18, 12) = \gcd(12, 6)$
3. $12 = 2 \cdot 6 + 0 \implies \gcd(12, 6) = \gcd(6, 0) = 6$

---

## 三、貝祖等式（Bézout's Identity）

知道了如何快速算出 $d = \gcd(a, b)$，接下來這條定理把 $\gcd(a, b)$ 轉化為一條**整數線性方程式**——它正是後續求模乘法反元素的理論引擎。

> [!THEOREM] 定理 3：貝祖等式（Bézout's Identity）
> 對任意不全為零的整數 $a, b \in \mathbb{Z}$，存在整數 $x, y \in \mathbb{Z}$（稱為**貝祖係數（Bézout coefficients）**）使得：
>
> $$
> ax + by = \gcd(a, b)
> $$
>
> 特別地，$\gcd(a, b) = 1 \iff \exists x, y \in \mathbb{Z},\; ax + by = 1$；且所有滿足 $ax + by = d$ 的整數解恰好為：
>
> $$
> (x, y) = \left(x_0 + k\frac{b}{d},\; y_0 - k\frac{a}{d}\right) \qquad (k \in \mathbb{Z})
> $$

> [!PROOF] 存在性、最大性與通解證明（Existence, Maximality & All Solutions）
> **1. 存在性與整除性（$d \mid a,\; d \mid b$）：**
> 考慮所有正整數線性組合的集合 $S = \{ax + by \mid x, y \in \mathbb{Z},\; ax + by > 0\}$。因 $a^2 + b^2 \in S$，故 $S \neq \emptyset$。由正整數的**良序原則（Well-Ordering Principle）**，$S$ 必有最小元素 $d = \min S = ax_0 + by_0 > 0$。
>
> 將 $a$ 除以 $d$ 寫成 $a = qd + r$（$0 \le r < d$），則：
>
> $$
> r = a - q(ax_0 + by_0) = a(1 - qx_0) + b(-qy_0)
> $$
>
> 若 $r > 0$，則 $r \in S$ 且 $r < d$，與 $d = \min S$ 矛盾！因此 $r = 0$，即 $d \mid a$；對稱地，同樣論證可得 $d \mid b$。
>
> **2. 最大性（$d = \gcd(a, b)$）：**
> 設 $c$ 為 $a$ 與 $b$ 的任意公因數。因 $c$ 必整除 $a, b$ 的任何整數線性組合，且 $d > 0$：
>
> $$
> c \mid a \;\land\; c \mid b \implies c \mid (ax_0 + by_0) = d \implies c \le d
> $$
>
> 既然 $d$ 本身是公因數且大於等於所有公因數，故 $d = \gcd(a, b)$。
>
> **3. 全部整數解結構：**
> - **充分性（Sufficiency）：** 直接代入檢驗：
>   $$
>   a\left(x_0 + k\frac{b}{d}\right) + b\left(y_0 - k\frac{a}{d}\right) = ax_0 + by_0 = d
>   $$
> - **必要性（Necessity）：** 設 $(x, y) \in \mathbb{Z}^2$ 滿足 $ax + by = d$。減去 $ax_0 + by_0 = d$ 得 $a(x - x_0) = -b(y - y_0)$。令 $a' = \frac{a}{d}$、$b' = \frac{b}{d}$ 並同除以 $d$，得 $a'(x - x_0) = -b'(y - y_0)$。因 $\gcd(a', b') = 1$，由剛證畢的存在性可知有整數 $u, v$ 滿足 $a'u + b'v = 1$。乘以 $(x - x_0)$ 並代換 $a'(x - x_0) = -b'(y - y_0)$：
>   $$
>   \begin{aligned}
>   x - x_0 &= a'(x - x_0)u + b'(x - x_0)v \\
>           &= -b'(y - y_0)u + b'(x - x_0)v \\
>           &= b'\bigl(v(x - x_0) - u(y - y_0)\bigr)
>   \end{aligned}
>   $$
>   故存在整數 $k \in \mathbb{Z}$ 使 $x = x_0 + k\frac{b}{d}$。當 $b \neq 0$ 時，代回 $a'(x - x_0) = -b'(y - y_0)$ 並消去 $b'$ 即得 $y = y_0 - k\frac{a}{d}$（當 $b = 0$ 時，$a' = \pm 1$ 且 $x = x_0$，任意 $y \in \mathbb{Z}$ 皆可寫為 $y_0 - k a'$）。

**具體例子：**
- $a = 12, b = 8$：$\gcd(12, 8) = 4$，一組解為 $12 \cdot 1 + 8 \cdot (-1) = 4$。
- $a = 7, b = 5$：$\gcd(7, 5) = 1$，一組解為 $7 \cdot (-2) + 5 \cdot 3 = 1$。

貝祖等式用良序原則保證了係數 $(x, y)$ 一定存在，但並沒有告訴我們該怎麼把它們「算」出來——下一篇，我們就讓歐幾里得演算法同步追蹤係數，正式解鎖**模乘法反元素**。

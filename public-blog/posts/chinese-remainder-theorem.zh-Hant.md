---
title: "中國剩餘定理（CRT）：把大模數拆解成平行的小世界"
subtitle: "聯立同餘方程組的唯一構造解、環同構 Z/NZ ≅ ∏ Z/n_iZ 與單位群分解"
slug: "chinese-remainder-theorem"
lang: "zh-Hant"
date: "2026-12-08"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 07A"
order: 7
summary: "完整證明中國剩餘定理（Chinese Remainder Theorem）的存在與唯一性構造，證明其為環同構並限制出單位群同構，進而推導尤拉函數的普遍乘積性 φ(ab) = φ(a)φ(b)。"
sources:
  - wiki/notes/chinese-remainder-theorem.md
  - wiki/notes/eulers-theorem.md
---

# 中國剩餘定理（CRT）：把大模數拆解成平行的小世界

在第六篇末，我們留下了一個問題：當模數 $N$ 是多個**兩兩互質（pairwise coprime）**整數的乘積時（例如 $N = pq$），在 $\mathbb{Z}/N\mathbb{Z}$ 裡的運算能不能拆開到各個較小的模數裡分頭計算，最後再毫無損失地合回來？

**中國剩餘定理（Chinese Remainder Theorem, CRT）**給出了肯定的答案，而且它同時給出兩種等價語言：在初等數論裡它是「聯立同餘方程組的唯一解」；在代數結構裡，它是「大環與小環直積之間的**環同構（ring isomorphism）**」。

---

## 一、定理陳述（Statement）

設 $n_1, \dots, n_k$ 為**兩兩互質**的正整數（即 $i \neq j$ 時 $\gcd(n_i, n_j) = 1$），且令 $N = \prod_{i=1}^k n_i$。

> [!THEOREM] 定理 1：中國剩餘定理（Chinese Remainder Theorem）
> 1. **聯立同餘方程組的唯一可解性：** 對任意整數 $a_1, \dots, a_k \in \mathbb{Z}$，存在模 $N$ 意義下唯一的 $x$ 滿足：
>    $$x \equiv a_i \pmod{n_i} \qquad (i = 1, \dots, k)$$
>    具體構造為令 $M_i = N / n_i$，並用第三篇的擴展歐幾里得演算法求出 $y_i \equiv M_i^{-1} \pmod{n_i}$，則：
>    $$x \equiv \sum_{i=1}^k a_i M_i y_i \pmod{N}$$
> 2. **環同構與單位群同構：** 自然約化映射 $\psi : \mathbb{Z}/N\mathbb{Z} \to \prod_{i=1}^k \mathbb{Z}/n_i\mathbb{Z}$：
>    $$\psi\bigl([x]_N\bigr) = \bigl([x]_{n_1}, \dots, [x]_{n_k}\bigr)$$
>    是一個**環同構（ring isomorphism）**；將 $\psi$ 限制到可逆元素上，誘導出**單位群同構（group isomorphism）**：
>    $$(\mathbb{Z}/N\mathbb{Z})^\times \cong (\mathbb{Z}/n_1\mathbb{Z})^\times \times \dots \times (\mathbb{Z}/n_k\mathbb{Z})^\times$$

---

## 二、聯立方程組存在性與唯一性證明

> [!PROOF] 第一部分證明（Existence & Uniqueness）
> - **存在性（Existence）：** 因對所有 $j \neq i$ 有 $\gcd(n_i, n_j) = 1$，故乘積 $M_i = \prod_{j \neq i} n_j$ 滿足 $\gcd(M_i, n_i) = 1$。由第二篇貝祖等式與第三篇定理 2，存在 $y_i$ 使得 $M_i y_i \equiv 1 \pmod{n_i}$；另一方面對每個 $j \neq i$ 皆有 $n_j \mid M_i$，所以 $M_i y_i \equiv 0 \pmod{n_j}$。令 $x = \sum_{i=1}^k a_i M_i y_i$，對任意索引 $j$ 取模 $n_j$：
>   $$x \equiv a_j M_j y_j + \sum_{i \neq j} a_i \cdot 0 \equiv a_j \cdot 1 = a_j \pmod{n_j}$$
> - **唯一性（Uniqueness $\bmod\, N$）：** 若 $x$ 與 $x'$ 同為解，則對每個 $i$ 都有 $n_i \mid (x - x')$。因各 $n_i$ 兩兩互質，它們的乘積必整除 $(x - x')$，即 $N \mid (x - x')$，故 $x \equiv x' \pmod{N}$。

**手算範例：** 解聯立同餘 $x \equiv 2 \pmod{3}$ 且 $x \equiv 3 \pmod{5}$（$N = 15$）：
- $M_1 = 5$，$y_1 \equiv 5^{-1} \equiv 2 \pmod{3}$
- $M_2 = 3$，$y_2 \equiv 3^{-1} \equiv 2 \pmod{5}$
- $x \equiv 2 \cdot 5 \cdot 2 + 3 \cdot 3 \cdot 2 = 20 + 18 = 38 \equiv 8 \pmod{15}$

---

## 三、環同構與單位群同構證明

> [!PROOF] 第二部分證明（Ring Isomorphism & Unit Group Restriction）
> **A. 證明 $\psi : \mathbb{Z}/N\mathbb{Z} \to \prod_{i=1}^k \mathbb{Z}/n_i\mathbb{Z}$ 為環同構：**
> 1. **良定義（Well-definedness）：** 若 $[x]_N = [x']_N$，則 $N \mid (x - x')$；因 $n_i \mid N$，故 $n_i \mid (x - x')$ 即 $[x]_{n_i} = [x']_{n_i}$。
> 2. **環同態（Ring homomorphism）：** 利用第四篇剩餘類環運算與直積環的分量運算：
>    $$
>    \begin{aligned}
>    \psi\bigl([x]_N + [y]_N\bigr)
>    &= \psi\bigl([x + y]_N\bigr) = \bigl([x + y]_{n_1}, \dots, [x + y]_{n_k}\bigr) \\
>    &= \bigl([x]_{n_1} + [y]_{n_1}, \dots, [x]_{n_k} + [y]_{n_k}\bigr) = \psi([x]_N) + \psi([y]_N) \\[4pt]
>    \psi\bigl([x]_N \cdot [y]_N\bigr)
>    &= \psi\bigl([xy]_N\bigr) = \bigl([xy]_{n_1}, \dots, [xy]_{n_k}\bigr) \\
>    &= \bigl([x]_{n_1}[y]_{n_1}, \dots, [x]_{n_k}[y]_{n_k}\bigr) = \psi([x]_N) \cdot \psi([y]_N) \\[4pt]
>    \psi\bigl([1]_N\bigr)
>    &= \bigl([1]_{n_1}, \dots, [1]_{n_k}\bigr) = 1_{\prod_{i=1}^k \mathbb{Z}/n_i\mathbb{Z}}
>    \end{aligned}
>    $$
> 3. **滿射性（Surjectivity）：** 給定任一目標組 $\bigl([a_1]_{n_1}, \dots, [a_k]_{n_k}\bigr)$，由第一部分的存在性可知必有整數 $x$ 使 $x \equiv a_i \pmod{n_i}$ 對所有 $i$ 成立，故 $\psi([x]_N) = \bigl([a_1]_{n_1}, \dots, [a_k]_{n_k}\bigr)$。
> 4. **單射性（Injectivity）：** 若 $\psi([x]_N) = \psi([x']_N)$，則 $x \equiv x' \pmod{n_i}$ 對所有 $i$ 成立，由第一部分的唯一性即得 $x \equiv x' \pmod{N}$，即 $[x]_N = [x']_N$。因此 $\psi$ 是雙射環同態，即**環同構**。
>
> **B. 證明限制在單位群上誘導群同構 $\tilde{\psi} : (\mathbb{Z}/N\mathbb{Z})^\times \xrightarrow{\sim} \prod_{i=1}^k (\mathbb{Z}/n_i\mathbb{Z})^\times$：**
> 1. **互質等價性（$\gcd(x, N) = 1 \iff \forall i,\; \gcd(x, n_i) = 1$）：**
>    - ($\Rightarrow$) 若 $d_i = \gcd(x, n_i)$，因 $d_i \mid n_i \mid N$ 且 $d_i \mid x$，故 $d_i \mid \gcd(x, N) = 1 \implies d_i = 1$。
>    - ($\Leftarrow$) 若 $\gcd(x, N) > 1$，必有某質數 $p$ 同時整除 $x$ 與 $N = \prod n_i$，進而整除某個 $n_i$，與 $\gcd(x, n_i) = 1$ 矛盾。
> 2. **成員等價與良定義限制：** 結合第四篇定理 3(2)：
>    $$[x]_N \in (\mathbb{Z}/N\mathbb{Z})^\times \iff \gcd(x, N) = 1 \iff \forall i,\; \gcd(x, n_i) = 1 \iff \forall i,\; [x]_{n_i} \in (\mathbb{Z}/n_i\mathbb{Z})^\times$$
>    故 $\psi$ 限制為映射 $\tilde{\psi} : (\mathbb{Z}/N\mathbb{Z})^\times \to \prod_{i=1}^k (\mathbb{Z}/n_i\mathbb{Z})^\times$。
> 3. **雙射群同態：** 單射性直接繼承自 $\psi$；對任何組 $\bigl([a_i]_{n_i}\bigr) \in \prod (\mathbb{Z}/n_i\mathbb{Z})^\times$，由 $\psi$ 滿射找到的 $[x]_N$ 必滿足 $\forall i, [x]_{n_i} \in (\mathbb{Z}/n_i\mathbb{Z})^\times$，從而 $[x]_N \in (\mathbb{Z}/N\mathbb{Z})^\times$（滿射性）；最後因 $\psi$ 保持乘法，故 $\tilde{\psi}$ 為**群同構**。

---

## 四、立即推論：尤拉函數的一般乘積性

在第六篇我們只用排容原理算出了兩個質數相乘的 $\varphi(pq)$。有了剛證完的單位群同構，現在可以一口氣把這條性質推廣到任意互質整數：

> [!THEOREM] 定理 2：尤拉函數的乘積性（Multiplicativity of $\varphi$）
> 若 $\gcd(a, b) = 1$（$a, b \in \mathbb{Z}_{>0}$），則 $\varphi(ab) = \varphi(a)\varphi(b)$。

> [!PROOF] 證明
> 由定理 1 給出的群同構 $(\mathbb{Z}/ab\mathbb{Z})^\times \cong (\mathbb{Z}/a\mathbb{Z})^\times \times (\mathbb{Z}/b\mathbb{Z})^\times$，同構兩邊群的元素個數必相等，故：
>
> $$\varphi(ab) = \bigl\lvert (\mathbb{Z}/ab\mathbb{Z})^\times \bigr\rvert = \bigl\lvert (\mathbb{Z}/a\mathbb{Z})^\times \bigr\rvert \cdot \bigl\lvert (\mathbb{Z}/b\mathbb{Z})^\times \bigr\rvert = \varphi(a)\varphi(b)$$

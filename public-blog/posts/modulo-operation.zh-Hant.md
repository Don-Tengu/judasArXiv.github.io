---
title: "同餘運算（Modular Arithmetic）：從歐幾里得除法到餘數的算術規則"
subtitle: "從帶餘除法出發，理解模數、同餘關係、四則運算相容性，以及為何同餘世界不能隨便做消去"
slug: "modulo-operation"
lang: "zh-Hant"
date: "2026-12-07"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 01"
order: 1
summary: "以英文術語對照梳理歐幾里得除法（Euclidean division）、模運算（modulo operation）、同餘關係（congruence）、運算相容性與消去律失效的反例。"
sources:
  - wiki/notes/modulo-operation.md
---

# 同餘運算（Modular Arithmetic）：從歐幾里得除法到餘數的算術規則

在密碼學中，我們很少直接在無限大的整數集合 $\mathbb{Z}$ 裡進行運算，而是把所有數字「摺疊」進一個有限的循環範圍內——這套處理餘數與循環的基礎工具，就是**模運算（modulo operation）**與**同餘運算（modular arithmetic）**。

---

## 一、歐幾里得除法與模運算（Euclidean Division & Modulo Operation）

一切的起點是**歐幾里得除法（Euclidean division）**：給定任意整數 $a \in \mathbb{Z}$（稱為**被除數（dividend）**）以及正整數 $n \in \mathbb{Z}_{>0}$（稱為**模數（modulus）**），都存在**唯一**的整數**商（quotient）** $q$ 與**餘數（remainder）** $r$，滿足：

$$
a = qn + r, \qquad 0 \le r < n
$$

我們將這個唯一的非負餘數記為 $a \bmod n = r$。特別需要注意負數的情況：

- $17 = 3 \cdot 5 + 2 \implies 17 \bmod 5 = 2$
- $-3 = (-1) \cdot 5 + 2 \implies (-3) \bmod 5 = 2$

因為數學定義嚴格要求 $0 \le r < n$，所以 $-3$ 除以 $5$ 的餘數是 $2$（而不是 $-3$），這與部分程式語言（如 C 或 Java）的 `%` 取餘符號行為不同。

---

## 二、同餘關係（Congruence Relation）與等價性證明

比起單純計算某個數除以 $n$ 的餘數，數論更常關心的是「**兩個整數除以 $n$ 是否落在同一個餘數上**」。

> [!NOTE] 定義：模 $n$ 同餘（Congruence Modulo $n$）
> 給定整數 $a, b \in \mathbb{Z}$ 與正整數 $n \in \mathbb{Z}_{>0}$，若 $n$ 整除（divides）它們的差 $a - b$，則稱 $a$ 與 $b$ **模 $n$ 同餘（congruent modulo $n$）**，記作：
>
> $$
> a \equiv b \pmod{n} \iff n \mid (a - b)
> $$

這個整除定義與「兩數除以 $n$ 留下相同餘數」完全等價：

> [!PROOF] 整除與等餘數的等價性（Equivalence of Divisibility and Equal Remainders）
> 寫出歐幾里得除法 $a = q_1 n + r_1$ 與 $b = q_2 n + r_2$（其中 $0 \le r_1, r_2 < n$），兩式相減得：
>
> $$
> a - b = (q_1 - q_2)n + (r_1 - r_2)
> $$
>
> - **若 $r_1 = r_2$：** 則 $a - b = (q_1 - q_2)n$，故 $n \mid (a - b)$。
> - **若 $n \mid (a - b)$：** 因 $n \mid (q_1 - q_2)n$，必然也有 $n \mid (r_1 - r_2)$。但由 $0 \le r_1, r_2 < n$ 可知 $-n < r_1 - r_2 < n$，這個開區間內唯一的 $n$ 的倍數只有 $0$，迫使 $r_1 = r_2$。

由於 $a \equiv b \pmod{n}$ 同時滿足**自反性（reflexivity）**、**對稱性（symmetry）**與**遞移性（transitivity）**，它是一個標準的**等價關係（equivalence relation）**。例如前面看到的 $17$ 與 $-3$，就滿足 $17 \equiv -3 \pmod{5}$（因為 $5 \mid (17 - (-3)) = 20$）。

---

## 三、算術相容性（Compatibility with Arithmetic）

同餘之所以強大，在於你可以「**邊算邊取餘數**」，而不會破壞結果的正確性。假設 $a \equiv a' \pmod{n}$ 且 $b \equiv b' \pmod{n}$，即存在整數 $k, \ell \in \mathbb{Z}$ 使得 $a - a' = kn$ 與 $b - b' = \ell n$：

1. **加減法相容性（Addition & Subtraction）：**
   $$
   (a \pm b) - (a' \pm b') = (a - a') \pm (b - b') = (k \pm \ell)n \implies a \pm b \equiv a' \pm b' \pmod{n}
   $$
2. **乘法相容性（Multiplication）：** 將 $a = a' + kn$ 與 $b = b' + \ell n$ 代入乘積展開：
   $$
   ab = (a' + kn)(b' + \ell n) = a'b' + (a'\ell + b'k + k\ell n)n \implies ab \equiv a'b' \pmod{n}
   $$
3. **正整數次方（Exponentiation）：** 對次方 $m \ge 1$ 使用**數學歸納法（mathematical induction）**，基底 $m = 1$ 顯然成立；若 $a^m \equiv (a')^m \pmod{n}$，兩邊再同乘 $a \equiv a' \pmod{n}$ 即得 $a^{m+1} \equiv (a')^{m+1} \pmod{n}$。

### 常見應用例子（Examples）

- **時鐘算術（Clock arithmetic，$\bmod\, 12$）：** $9 + 5 = 14 \equiv 2 \pmod{12}$（$9$ 點過後 $5$ 小時是 $2$ 點）。
- **乘法前的模約簡（Modular reduction）：** 想求 $23 \cdot 47$ 的個位數（即 $\bmod\, 10$），不必先算出 $1081$，只要先約簡再相乘：

$$
23 \equiv 3 \pmod{10}, \quad 47 \equiv 7 \pmod{10} \implies 23 \cdot 47 \equiv 3 \cdot 7 = 21 \equiv 1 \pmod{10}
$$

在計算超大整數的**模冪運算（modular exponentiation）**時，也正是靠每一步都先取餘數來避免中間數值膨脹。

---

## 四、為什麼同餘不能隨便「消去」？

既然加法、減法、乘法與次方都能安心先取餘數再算，那**除法（division）**或**消去律（cancellation law）**呢？答案是：**一般情況下並不成立**。

> [!WARNING] 不可任意約分／消去（No Arbitrary Cancellation）
> 考慮模數 $n = 6$：
>
> $$
> 2 \cdot 3 = 6 \equiv 0 \equiv 2 \cdot 0 \pmod{6}
> $$
>
> 如果像一般整數運算那樣把兩邊的 $2$ 直接消掉，會得到 $3 \equiv 0 \pmod{6}$，這顯然是錯的！

由此可見，在同餘運算中不能直接「除以一個數」。至於什麼條件下才允許在模 $n$ 底下做乘法反運算（亦即何時能安全地消去因子 $a$），就要看整數之間的最大公因數與**模乘法反元素（modular multiplicative inverse）**何時存在——這也是接下來進入密碼學數論的核心起點。

```python
# Modular arithmetic in Python preserves 0 <= r < n even for negative dividends
assert (-3) % 5 == 2
assert 17 % 5 == 2

# Counterexample to arbitrary cancellation modulo 6
assert (2 * 3) % 6 == (2 * 0) % 6 == 0
assert 3 % 6 != 0
```

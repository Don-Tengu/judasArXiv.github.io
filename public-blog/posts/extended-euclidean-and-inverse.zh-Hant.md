---
title: "擴展歐幾里得演算法與模乘法反元素：把「消去律」找回來"
subtitle: "用迴圈不變式同步追蹤貝祖係數，給出同餘世界「何時能做除法」的精確充要條件"
slug: "extended-euclidean-and-inverse"
lang: "zh-Hant"
date: "2026-12-08"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 03"
order: 3
summary: "以兩步數學歸納法證明擴展歐幾里得演算法（Extended Euclidean Algorithm）的迴圈不變式，並完整證明模乘法反元素（modular multiplicative inverse）的存在準則與唯一性。"
sources:
  - wiki/notes/extended-euclidean-algorithm.md
  - wiki/notes/modular-multiplicative-inverse.md
---

# 擴展歐幾里得演算法與模乘法反元素：把「消去律」找回來

上一篇我們用**貝祖等式（Bézout's identity）**證明了：對任意不全為零的整數 $a, b$，一定存在整數 $x, y$ 滿足 $ax + by = \gcd(a, b)$。但良序原則只給了存在性，沒有直接告訴我們演算法。

這一篇要完成兩件事：先讓**歐幾里得演算法（Euclidean algorithm）**在向下取餘數的同時把 $(x, y)$ 一併算出來；再用這對係數精確回答第一篇留下的問題——**什麼時候整數 $a$ 在模 $m$ 下存在反元素、可以安全地進行消去？**

---

## 一、擴展歐幾里得演算法（Extended Euclidean Algorithm）

與其先算完 $\gcd(a, b)$ 再一步步往回代換，**擴展歐幾里得演算法（Extended Euclidean Algorithm）**選擇在每一步直接維護**迴圈不變式（loop invariant）** $r_i = a x_i + b y_i$（設 $a, b \ge 0$ 且不全為零）：

1. **初始化（Initialize）：**
   $$(r_0, x_0, y_0) = (a, 1, 0), \qquad (r_1, x_1, y_1) = (b, 0, 1)$$
2. **迭代（Iterate，$i = 1, 2, \dots$ 且 $r_i \neq 0$）：** 計算商 $q_i = \lfloor r_{i-1} / r_i \rfloor$ 與餘數 $r_{i+1} = r_{i-1} - q_i r_i$，並對 $(x_i, y_i)$ 做完全相同的線性更新：
   $$x_{i+1} = x_{i-1} - q_i x_i, \qquad y_{i+1} = y_{i-1} - q_i y_i$$
3. **終止（Terminate）：** 當 $r_k = 0$ 時停止，輸出 $\gcd(a, b) = r_{k-1}$ 與貝祖係數 $(x, y) = (x_{k-1}, y_{k-1})$。

> [!THEOREM] 定理 1：擴展歐幾里得演算法的正確性（Correctness）
> 上述演算法必在有限步終止，且輸出的 $(x_{k-1}, y_{k-1})$ 滿足 $a x_{k-1} + b y_{k-1} = \gcd(a, b)$。

> [!PROOF] 迴圈不變式與正確性證明（Loop Invariant Proof）
> 我們對步驟索引 $i \ge 0$ 使用**兩步數學歸納法（two-step induction）**證明 $a x_i + b y_i = r_i$ 恆成立：
>
> - **基底情形（$i = 0, 1$）：**
>   $$a x_0 + b y_0 = a(1) + b(0) = a = r_0, \qquad a x_1 + b y_1 = a(0) + b(1) = b = r_1$$
> - **歸納步驟（Inductive step）：** 假設 $a x_{i-1} + b y_{i-1} = r_{i-1}$ 與 $a x_i + b y_i = r_i$ 皆成立，代入 $r_{i+1} = r_{i-1} - q_i r_i$ 並合併 $a, b$ 的係數：
>   $$
>   \begin{aligned}
>   r_{i+1} &= r_{i-1} - q_i r_i \\
>           &= (a x_{i-1} + b y_{i-1}) - q_i(a x_i + b y_i) \\
>           &= a(x_{i-1} - q_i x_i) + b(y_{i-1} - q_i y_i) \\
>           &= a x_{i+1} + b y_{i+1}
>   \end{aligned}
>   $$
>
> 由第二篇證畢的歐幾里得演算法終止性與正確性，嚴格遞減的非負餘數序列必在有限步抵達 $r_k = 0$（$k \ge 1$），且最後一個非零餘數為 $r_{k-1} = \gcd(a, b)$。將不變式代入 $i = k - 1$ 即得：
>
> $$a x_{k-1} + b y_{k-1} = r_{k-1} = \gcd(a, b)$$

### 手算表格範例：追蹤 $(11, 3)$

| $i$ | 商 $q_i$ | 餘數 $r_i$ | $x_i$ | $y_i$ | 不變式驗證 ($11x_i + 3y_i = r_i$) |
| :---: | :---: | :---: | :---: | :---: | :--- |
| $0$ | — | $11$ | $1$ | $0$ | $11(1) + 3(0) = 11$ |
| $1$ | — | $3$ | $0$ | $1$ | $11(0) + 3(1) = 3$ |
| $2$ | $\lfloor 11/3 \rfloor = 3$ | $2$ | $1$ | $-3$ | $11(1) + 3(-3) = 2$ |
| $3$ | $\lfloor 3/2 \rfloor = 1$ | $1$ | $-1$ | $4$ | $11(-1) + 3(4) = 1$ |
| $4$ | $\lfloor 2/1 \rfloor = 2$ | $0$ | — | — | 終止 ($r_4 = 0$) |

從 $i = 3$ 一列讀出 $\gcd(11, 3) = 1$ 且 $(x, y) = (-1, 4)$。

---

## 二、模乘法反元素（Modular Multiplicative Inverse）

有了計算貝祖係數的工具，我們就能正式定義同餘世界裡的「倒數」。

> [!NOTE] 定義：模乘法反元素（Modular Multiplicative Inverse）
> 給定整數 $a$ 與正整數 $m \ge 1$，若整數 $x$ 滿足：
>
> $$ax \equiv 1 \pmod{m}$$
>
> 則稱 $x$ 為 $a$ 模 $m$ 的**模乘法反元素**，常記作 $a^{-1} \bmod m$。

> [!THEOREM] 定理 2：存在充要條件與模 $m$ 唯一性
> 整數 $a$ 在模 $m$ 下存在模乘法反元素，**若且唯若（if and only if）** $\gcd(a, m) = 1$（即 $a$ 與 $m$ **互質（coprime）**）；且當反元素存在時，它在模 $m$ 下**唯一（unique modulo $m$）**，並可由擴展歐幾里得演算法直接算出。

> [!PROOF] 必要性、充分性與唯一性證明
> - **必要性（$\exists x,\; ax \equiv 1 \pmod{m} \implies \gcd(a, m) = 1$）：**
>   若 $ax \equiv 1 \pmod{m}$，由同餘定義可知 $m \mid (ax - 1)$，故存在 $k \in \mathbb{Z}$ 使 $ax - 1 = km$，改寫為：
>   $$ax + m(-k) = 1$$
>   設 $d = \gcd(a, m) > 0$。因 $d \mid a$ 且 $d \mid m$，$d$ 必整除線性組合 $ax - km = 1$，迫使 $d = 1$。
>
> - **充分性與構造（$\gcd(a, m) = 1 \implies \exists x,\; ax \equiv 1 \pmod{m}$）：**
>   當 $\gcd(a, m) = 1$ 時，對 $(a, m)$ 執行擴展歐幾里得演算法可得出整數 $x, y$ 滿足：
>   $$ax + my = 1$$
>   移項得 $ax - 1 = (-y)m$，即 $m \mid (ax - 1)$，因此 $ax \equiv 1 \pmod{m}$，故 $x \bmod m$ 即為所求反元素。
>
> - **模 $m$ 唯一性（Uniqueness $\bmod\, m$）：**
>   假設另有整數 $x'$ 滿足 $ax' \equiv 1 \pmod{m}$。利用第一篇證過的乘法相容性與結合律：
>   $$x' \equiv x' \cdot 1 \equiv x'(ax) = (x'a)x \equiv 1 \cdot x = x \pmod{m}$$
>   因此模乘法反元素在模 $m$ 意義下唯一。

---

## 三、回到第一篇的消去律問題

現在我們終於能用一條推論完美回答第一篇的問題：

> [!THEOREM] 推論：同餘消去條件（Conditional Cancellation）
> 若 $\gcd(c, m) = 1$ 且 $ac \equiv bc \pmod{m}$，則必有 $a \equiv b \pmod{m}$。

> [!PROOF] 證明
> 因 $\gcd(c, m) = 1$，由定理 2 存在 $c^{-1}$ 滿足 $c \cdot c^{-1} \equiv 1 \pmod{m}$。將 $ac \equiv bc \pmod{m}$ 兩邊同乘 $c^{-1}$：
>
> $$a \equiv a(c \cdot c^{-1}) = (ac)c^{-1} \equiv (bc)c^{-1} = b(c \cdot c^{-1}) \equiv b \pmod{m}$$

這也解釋了為何第一篇中 $2 \cdot 3 \equiv 2 \cdot 0 \pmod{6}$ 不能消去 $2$——因為 $\gcd(2, 6) = 2 \neq 1$，$2$ 在模 $6$ 下根本沒有反元素；相反地，回到上面表格 $11(-1) + 3(4) = 1$，取模 $11$ 立刻得到 $3 \cdot 4 \equiv 1 \pmod{11}$，即 $3^{-1} \equiv 4 \pmod{11}$。

```python
def egcd(a: int, b: int) -> tuple[int, int, int]:
    r0, x0, y0 = a, 1, 0
    r1, x1, y1 = b, 0, 1
    while r1 != 0:
        q = r0 // r1
        r0, r1 = r1, r0 - q * r1
        x0, x1 = x1, x0 - q * x1
        y0, y1 = y1, y0 - q * y1
    return r0, x0, y0

def modinv(a: int, m: int) -> int:
    g, x, _ = egcd(a % m, m)
    if g != 1:
        raise ValueError("modular inverse does not exist")
    return x % m

assert modinv(3, 11) == 4
```

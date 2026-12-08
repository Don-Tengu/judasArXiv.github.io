---
title: "費馬小定理與尤拉定理：有限單位群上的週期繞回"
subtitle: "從質數模數的排列消去，推廣到一般合數的尤拉函數 φ(n) 與拉格朗日定理的直接應用"
slug: "fermats-little-theorem-and-eulers-theorem"
lang: "zh-Hant"
date: "2026-12-08"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 06"
order: 6
summary: "以初等數論排列法與群論拉格朗日定理雙軌證明費馬小定理與尤拉定理，並嚴格推導質數冪與雙質數乘積的尤拉函數公式 φ(pq) = (p-1)(q-1)。"
sources:
  - wiki/notes/fermats-little-theorem.md
  - wiki/notes/eulers-theorem.md
---

# 費馬小定理與尤拉定理：有限單位群上的週期繞回

上一篇我們在抽象群論裡證明了一個強大的結論：對任何有限群 $G$ 與任意元素 $g \in G$，都有 $g^{\lvert G \rvert} = e$。現在只要把這個抽象定理套回我們在第四篇構造的**單位群（unit group）** $(\mathbb{Z}/n\mathbb{Z})^\times$ 上，就能立刻收穫數論與密碼學最核心的兩條指數定理。

---

## 一、費馬小定理（Fermat's Little Theorem）

先看最單純的質數模數 $p$。當 $p$ 為質數時，所有非零剩餘類 $\{1, \dots, p - 1\}$ 都與 $p$ 互質，構成大小為 $p - 1$ 的單位群 $(\mathbb{Z}/p\mathbb{Z})^\times$。

> [!THEOREM] 定理 1：費馬小定理（Fermat's Little Theorem）
> 設 $p$ 為質數。若整數 $a$ 滿足 $p \nmid a$，則：
>
> $$a^{p - 1} \equiv 1 \pmod{p}$$
>
> 等價地，對**所有**整數 $a \in \mathbb{Z}$ 皆有：
>
> $$a^p \equiv a \pmod{p}$$

> [!PROOF] 兩種證明（排列消去法與群論法）
> **方法一（初等排列消去法）：**
> - **若 $p \mid a$：** 則 $a \equiv 0 \pmod{p} \implies a^p \equiv 0 \equiv a \pmod{p}$。
> - **若 $p \nmid a$：** 將 $\{1, \dots, p - 1\}$ 中的每個元素都乘以 $a$。這些乘積模 $p$ 兩兩相異（由第三篇消去律，$\gcd(a, p) = 1$）：
>   $$ai \equiv aj \pmod{p} \implies p \mid a(i - j) \implies p \mid (i - j) \implies i = j \quad (1 \le i, j \le p - 1)$$
>   且因 $p \nmid a$ 與 $p \nmid i$，每個 $ai \not\equiv 0 \pmod{p}$，故 $\{a\cdot 1, \dots, a(p-1)\}$ 恰好是 $\{1, \dots, p-1\} \bmod p$ 的一個重新排列。把全部元素相乘：
>   $$\prod_{i=1}^{p-1} (ai) \equiv \prod_{i=1}^{p-1} i \pmod{p} \implies a^{p-1}(p - 1)! \equiv (p - 1)! \pmod{p}$$
>   因為 $(p - 1)!$ 中所有因子皆小於 $p$，故 $\gcd((p - 1)!, p) = 1$，由第三篇推論消去 $(p - 1)!$ 即得 $a^{p-1} \equiv 1 \pmod{p}$；兩邊同乘 $a$ 即得 $a^p \equiv a \pmod{p}$。
>
> **方法二（群論拉格朗日定理法）：**
> 當 $p \nmid a$ 時，$[a]_p \in (\mathbb{Z}/p\mathbb{Z})^\times$。由第四篇知 $\lvert (\mathbb{Z}/p\mathbb{Z})^\times \rvert = p - 1$，直接套用第五篇定理 3(3)（$g^{\lvert G \rvert} = e$）即得 $[a]_p^{p - 1} = [1]_p$，亦即 $a^{p - 1} \equiv 1 \pmod{p}$。

### 逆命題並不成立（費馬偽質數與卡邁克爾數）

若 $a^{n - 1} \equiv 1 \pmod{n}$ 成立，是否就能斷言 $n$ 一定是質數？**不行。** 有些合數 $n$（稱為**卡邁克爾數（Carmichael numbers）**，最小例子為 $561 = 3 \cdot 11 \cdot 17$）對**所有**與 $n$ 互質的 $a$ 都滿足 $a^{n - 1} \equiv 1 \pmod{n}$。實務上（如 RSA 選取大質數）需改用檢查 $1$ 的平方根的機率性檢驗（例如 Miller–Rabin 質數測試）。

---

## 二、尤拉函數 $\varphi(n)$（Euler's Totient Function）

當模數從質數 $p$ 推廣到任意正整數 $n$ 時，單位群 $(\mathbb{Z}/n\mathbb{Z})^\times$ 的元素個數不再只是 $n - 1$，而是一個在數論中極為核心的函數——**尤拉函數（Euler's totient function）** $\varphi(n)$：

$$\varphi(n) = \lvert (\mathbb{Z}/n\mathbb{Z})^\times \rvert = \bigl\lvert \{x \in \{1, \dots, n\} : \gcd(x, n) = 1\} \bigr\rvert$$

在 RSA 裡，我們最常需要計算質數冪 $p^k$ 與兩個相異質數乘積 $n = pq$ 的 $\varphi$ 值：

> [!THEOREM] 定理 2：質數冪與雙質數乘積的 $\varphi$ 公式
> 1. 對任何質數 $p$ 與整數 $k \ge 1$：
>    $$\varphi(p^k) = p^k - p^{k - 1} = p^{k - 1}(p - 1)$$
> 2. 對任意兩個相異質數 $p \neq q$：
>    $$\varphi(pq) = (p - 1)(q - 1)$$

> [!PROOF] 計數證明（Direct Counting）
> 1. **$\varphi(p^k)$：** 在 $\{1, 2, \dots, p^k\}$ 共 $p^k$ 個整數中，一個數與 $p^k$ 不互質，若且唯若它是 $p$ 的倍數。這些倍數恰好為 $\{p, 2p, \dots, p^{k - 1}p\}$，共 $p^{k - 1}$ 個。扣除它們即得：
>    $$\varphi(p^k) = p^k - p^{k - 1} = p^{k - 1}(p - 1)$$
> 2. **$\varphi(pq)$（排容原理，Inclusion–Exclusion）：** 在 $\{1, 2, \dots, pq\}$ 共 $pq$ 個整數中，與 $pq$ 不互質的數必為 $p$ 的倍數或 $q$ 的倍數：
>    - $p$ 的倍數為 $\{p, 2p, \dots, qp\}$，共 $q$ 個；
>    - $q$ 的倍數為 $\{q, 2q, \dots, pq\}$，共 $p$ 個；
>    - 同時是 $p$ 與 $q$ 的倍數（即 $pq$ 的倍數，因為 $p \neq q$ 為質數）在範圍內只有 $pq$ 這 $1$ 個，被扣除了兩次需加回 $1$。
>
>    因此與 $pq$ 互質的個數為：
>    $$\varphi(pq) = pq - q - p + 1 = (p - 1)(q - 1)$$

（在下一篇建立中國剩餘定理後，我們還會把雙質數的結果推廣成一般互質乘積性 $\varphi(ab) = \varphi(a)\varphi(b)$。）

---

## 三、尤拉定理（Euler's Theorem）

> [!THEOREM] 定理 3：尤拉定理（Euler's Theorem）
> 設 $n \in \mathbb{Z}_{>0}$。對任何滿足 $\gcd(a, n) = 1$ 的整數 $a$，恆有：
>
> $$a^{\varphi(n)} \equiv 1 \pmod{n}$$

> [!PROOF] 兩種證明（互質排列法與群論法）
> **方法一（初等互質排列法）：**
> 設 $R = \{r_1, r_2, \dots, r_{\varphi(n)}\}$ 為 $\{1, \dots, n\}$ 中所有與 $n$ 互質的整數。對每個 $r_i$，因 $\gcd(a, n) = 1$ 且 $\gcd(r_i, n) = 1$，乘積 $a r_i$ 也滿足 $\gcd(a r_i, n) = 1$（若質數 $q$ 整除 $a r_i$ 與 $n$，則 $q \mid a$ 或 $q \mid r_i$，皆矛盾）。此外，這些乘積模 $n$ 兩兩相異：
>
> $$a r_i \equiv a r_j \pmod{n} \implies n \mid a(r_i - r_j) \xrightarrow{\gcd(a, n) = 1} n \mid (r_i - r_j) \implies r_i = r_j$$
>
> 因此 $\{a r_1 \bmod n, \dots, a r_{\varphi(n)} \bmod n\}$ 恰好就是 $R$ 的一個排列。令 $P = \prod_{i=1}^{\varphi(n)} r_i$，因每個 $r_i$ 與 $n$ 互質，故 $\gcd(P, n) = 1$；將兩組集合元素各自相乘並由第三篇消去律約去 $P$：
>
> $$\prod_{i=1}^{\varphi(n)} (a r_i) \equiv \prod_{i=1}^{\varphi(n)} r_i \pmod{n} \implies a^{\varphi(n)} P \equiv P \pmod{n} \implies a^{\varphi(n)} \equiv 1 \pmod{n}$$
>
> **方法二（群論拉格朗日定理法）：**
> 當 $\gcd(a, n) = 1$ 時，$[a]_n \in (\mathbb{Z}/n\mathbb{Z})^\times$。此有限群的階為 $\lvert (\mathbb{Z}/n\mathbb{Z})^\times \rvert = \varphi(n)$，直接套用第五篇定理 3(3)（$g^{\lvert G \rvert} = e$）即得 $[a]_n^{\varphi(n)} = [1]_n$，即 $a^{\varphi(n)} \equiv 1 \pmod{n}$。

尤拉定理已經非常接近 RSA 了——但還差最後兩塊拼圖：
1. 對於 $n = pq$，$\varphi(pq) = (p-1)(q-1)$ **通常不是**讓所有元素回到 $1$ 的最小群指數 $\exp\bigl((\mathbb{Z}/pq\mathbb{Z})^\times\bigr)$；
2. 若明文 $m$ 恰好與 $n = pq$ 不互質（例如 $p \mid m$），尤拉定理並不適用，要怎麼保證解密依然正確？

下一篇，我們將透過**中國剩餘定理（Chinese Remainder Theorem）**與**卡邁克爾函數 $\lambda(n)$** 一次補齊這兩塊拼圖。

---
title: "卡邁克爾函數 λ(n)：把同餘世界同步歸一的最小指數"
subtitle: "利用中國剩餘定理與群指數理論，將尤拉函數精煉至最小週期 λ(pq) = lcm(p - 1, q - 1)"
slug: "carmichaels-totient-function"
lang: "zh-Hant"
date: "2026-12-08"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 07B"
order: 8
summary: "以第 05 篇群指數定理與第 07A 篇 CRT 同構為基礎，完整推導卡邁克爾函數 λ(n) 在質數冪、2 的冪與雙質數乘積 n = pq 上的精確公式。"
sources:
  - wiki/notes/carmichaels-totient-function.md
---

# 卡邁克爾函數 $\lambda(n)$：把同餘世界同步歸一的最小指數

在第六篇，尤拉定理告訴我們只要 $\gcd(a, n) = 1$，就有 $a^{\varphi(n)} \equiv 1 \pmod{n}$。但 $\varphi(n)$ 往往比實際需要的指數大上一倍以上——用第五篇建立的語言來說，**卡邁克爾函數（Carmichael's totient function）** $\lambda(n)$ 正是單位群 $(\mathbb{Z}/n\mathbb{Z})^\times$ 的**群指數（group exponent）**：

$$\lambda(n) = \exp\bigl((\mathbb{Z}/n\mathbb{Z})^\times\bigr) = \min\bigl\{m \in \mathbb{Z}_{>0} : \forall a \text{ with } \gcd(a, n) = 1,\; a^m \equiv 1 \pmod{n}\bigr\}$$

由第五篇定理 4(1)，必然滿足 $\lambda(n) \mid \varphi(n)$。

---

## 一、完整公式（Formula via Prime Factorization）

> [!THEOREM] 定理 1：卡邁克爾函數的質因數分解公式
> 設正整數的質因數分解為 $n = \prod_{i=1}^k p_i^{e_i}$（各 $p_i$ 相異且 $e_i \ge 1$），則：
>
> $$\lambda(n) = \operatorname{lcm}\bigl(\lambda(p_1^{e_1}), \dots, \lambda(p_k^{e_k})\bigr)$$
>
> 其中各質數冪分量滿足：
> - $\lambda(1) = 1$
> - 奇質數冪 $p^e$（或 $p^e \in \{2, 4\}$）：$\lambda(p^e) = \varphi(p^e) = p^{e - 1}(p - 1)$
> - $2$ 的高次冪 $2^e$（$e \ge 3$）：$\lambda(2^e) = 2^{e - 2} = \frac{1}{2}\varphi(2^e)$
>
> 特別地，對兩個相異奇質數的乘積 $n = pq$：
>
> $$\lambda(pq) = \operatorname{lcm}(p - 1, q - 1) = \frac{\varphi(pq)}{\gcd(p - 1, q - 1)} \le \frac{1}{2}\varphi(pq)$$

---

## 二、CRT 歸約與小情況

（當 $n = 1$ 時，$(\mathbb{Z}/1\mathbb{Z})^\times = \{[0]_1\}$ 為一階平凡群，故 $\lambda(1) = 1$。）

> [!PROOF] 步驟 1：CRT 歸約與 $p^e \in \{2, 4\}$
> **1. CRT 歸約：** 因 $p_1^{e_1}, \dots, p_k^{e_k}$ 兩兩互質，第 07A 篇定理 1 給出群同構：
> $$(\mathbb{Z}/n\mathbb{Z})^\times \cong \prod_{i=1}^k (\mathbb{Z}/p_i^{e_i}\mathbb{Z})^\times$$
> 由第 05 篇定理 4(2)（群指數的同構不變性與直積 $\operatorname{lcm}$ 公式）：
> $$\lambda(n) = \exp\bigl((\mathbb{Z}/n\mathbb{Z})^\times\bigr) = \operatorname{lcm}\Bigl(\exp\bigl((\mathbb{Z}/p_1^{e_1}\mathbb{Z})^\times\bigr), \dots, \exp\bigl((\mathbb{Z}/p_k^{e_k}\mathbb{Z})^\times\bigr)\Bigr) = \operatorname{lcm}\bigl(\lambda(p_1^{e_1}), \dots, \lambda(p_k^{e_k})\bigr)$$
>
> **2. 小情況 $p^e \in \{2, 4\}$：**
> - $(\mathbb{Z}/2\mathbb{Z})^\times = \{[1]_2\}$ 只有單位元，故 $\lambda(2) = 1 = \varphi(2)$。
> - $(\mathbb{Z}/4\mathbb{Z})^\times = \{[1]_4, [3]_4\}$ 中 $\operatorname{ord}_4([1]_4) = 1$、$\operatorname{ord}_4([3]_4) = 2$（因 $3^2 = 9 \equiv 1 \pmod{4}$），故 $\lambda(4) = \operatorname{lcm}(1, 2) = 2 = \varphi(4)$。

---

## 三、奇質數冪 $p^e$（$p \ge 3,\; e \ge 1$）

> [!THEOREM] 引理：有限體 $\mathbb{Z}/p\mathbb{Z}$ 上的多項式根數上界
> 任何次數為 $d \ge 0$ 的非零同餘方程 $f(x) = \sum_{j=0}^d a_j x^j \equiv 0 \pmod{p}$（$p \nmid a_d$）在模 $p$ 下至多有 $d$ 個相異根。

> [!PROOF] 引理與奇質數冪證明
> **1. 引理證明（對次數 $d$ 歸納）：**
> - $d = 0$：$f(x) = a_0 \not\equiv 0 \pmod{p}$ 有 $0 \le 0$ 個根。
> - $d \ge 1$：若無根則 $0 \le d$ 成立。否則取一根 $r$（$f(r) \equiv 0 \pmod{p}$），相減消去常數項並分解 $x^j - r^j = (x - r)\sum_{i=0}^{j-1} r^i x^{j-1-i}$：
>   $$f(x) \equiv f(x) - f(r) = \sum_{j=1}^d a_j(x^j - r^j) = (x - r)q(x) \pmod{p}$$
>   其中 $q(x)$ 次數為 $d - 1$ 且首項係數為 $a_d$（$p \nmid a_d$）。由第四篇定理 3(3)，$\mathbb{Z}/p\mathbb{Z}$ 是體故無零因子（整環），$(x - r)q(x) \equiv 0 \pmod{p}$ 迫使 $x \equiv r \pmod{p}$ 或 $q(x) \equiv 0 \pmod{p}$。由歸納假設 $q(x)$ 至多有 $d - 1$ 個根，故 $f(x)$ 至多有 $1 + (d - 1) = d$ 個根。
>
> **2. 基底 $e = 1$（$\lambda(p) = p - 1$）：**
> 設 $m = \lambda(p)$。所有 $x \in (\mathbb{Z}/p\mathbb{Z})^\times$ 皆滿足 $x^m - 1 \equiv 0 \pmod{p}$，而這 $p - 1$ 個元素全是 $d = m$ 次多項式 $x^m - 1$ 的根，由引理迫使 $p - 1 \le m$。反之由第 05 篇定理 4(1)，$m \mid \varphi(p) = p - 1 \implies m \le p - 1$，故 $\lambda(p) = p - 1$。再由第 05 篇定理 4(3)（有限阿貝爾群群指數可達性），存在 $g \in (\mathbb{Z}/p\mathbb{Z})^\times$ 滿足 $\operatorname{ord}_p(g) = p - 1$。
>
> **3. 構造階為 $p - 1$ 的因子（$e \ge 2$）：**
> 令 $h = g^{p^{e - 1}}$。因 $\gcd(g, p^e) = 1$，由第六篇尤拉定理 $h^{p - 1} = g^{p^{e - 1}(p - 1)} = g^{\varphi(p^e)} \equiv 1 \pmod{p^e}$，故 $\operatorname{ord}_{p^e}(h) \mid (p - 1)$。反之若 $h^k \equiv 1 \pmod{p^e}$，取模 $p$ 並反覆套用費馬小定理 $g^p \equiv g \pmod{p}$ 得 $h = g^{p^{e - 1}} \equiv g \pmod{p}$，從而 $g^k \equiv 1 \pmod{p}$，由 $\operatorname{ord}_p(g) = p - 1$ 迫使 $(p - 1) \mid k$。互相整除得出：
> $$\operatorname{ord}_{p^e}(h) = p - 1$$
>
> **4. 構造階為 $p^{e - 1}$ 的因子（$e \ge 2$）：**
> 考慮 $1 + p$（$\gcd(1 + p, p) = 1$）。先對 $k \ge 0$ 歸納證明 $(1 + p)^{p^k} = 1 + p^{k + 1} t_k$ 且 $p \nmid t_k$：
> - $k = 0$：$(1 + p)^1 = 1 + p^1 \cdot 1$（$p \nmid t_0 = 1$）。
> - $k \to k + 1$：將 $(1 + p^{k + 1} t_k)^p$ 以二項式定理展開：
>   $$(1 + p)^{p^{k + 1}} = (1 + p^{k + 1} t_k)^p = 1 + p^{k + 2} t_k + \sum_{j=2}^p \binom{p}{j} p^{j(k + 1)} t_k^j$$
>   對於 $2 \le j < p$，$p \mid \binom{p}{j}$ 且 $j(k + 1) \ge 2(k + 1) \ge k + 2$，故 $p^{k + 3}$ 整除該項；對於 $j = p$（因 $p \ge 3$），$p(k + 1) \ge 3(k + 1) \ge k + 3$，同樣被 $p^{k + 3}$ 整除。於是總和可寫成 $p^{k + 3} M = p^{k + 2}(pM)$，得到 $(1 + p)^{p^{k + 1}} = 1 + p^{k + 2} t_{k + 1}$，其中 $t_{k + 1} = t_k + pM \equiv t_k \not\equiv 0 \pmod{p}$。
>
> 分別取 $k = e - 1$ 與 $k = e - 2$：
> - $(1 + p)^{p^{e - 1}} = 1 + p^e t_{e - 1} \equiv 1 \pmod{p^e} \implies \operatorname{ord}_{p^e}(1 + p) \mid p^{e - 1}$；
> - $(1 + p)^{p^{e - 2}} = 1 + p^{e - 1} t_{e - 2} \not\equiv 1 \pmod{p^e} \implies \operatorname{ord}_{p^e}(1 + p) \nmid p^{e - 2}$。
>
> 因質數冪 $p^{e - 1}$ 的所有真因數皆整除 $p^{e - 2}$，排除了 $p^{e - 2}$ 就排除了全部真因數，故 $\operatorname{ord}_{p^e}(1 + p) = p^{e - 1}$。
>
> **5. 合併：** $\lambda(p^e) = \operatorname{lcm}\{\operatorname{ord}_{p^e}(x)\}$ 同時被 $p - 1$ 與 $p^{e - 1}$ 整除，因 $\gcd(p - 1, p^{e - 1}) = 1$，故 $\varphi(p^e) = p^{e - 1}(p - 1) \mid \lambda(p^e)$；結合 $\lambda(p^e) \mid \varphi(p^e)$ 即得 $\lambda(p^e) = \varphi(p^e)$。

---

## 四、$2$ 的高次冪（$e \ge 3$）與雙質數乘積 $n = pq$

> [!PROOF] 步驟 4 與 5 證明
> **1. $2^e$（$e \ge 3$）的上界 $\lambda(2^e) \mid 2^{e - 2}$：**
> 與 $2^e$ 互質者恰為奇數 $a = 2k + 1$。對 $e \ge 3$ 歸納證明 $a^{2^{e - 2}} \equiv 1 \pmod{2^e}$：
> - $e = 3$：$a^2 = (2k + 1)^2 = 4k(k + 1) + 1$；相鄰整數 $k(k+1)$ 必為偶數，故 $8 \mid 4k(k+1)$ 即 $a^2 \equiv 1 \pmod{8}$。
> - $e \to e + 1$：設 $a^{2^{e - 2}} = 1 + 2^e m$，平方得 $a^{2^{e - 1}} = 1 + 2^{e + 1}m + 2^{2e}m^2$，因 $e \ge 3 \implies 2e \ge e + 3 > e + 1$，兩項皆被 $2^{e + 1}$ 整除。
>
> **2. $a = 5$ 的精確階 $\operatorname{ord}_{2^e}(5) = 2^{e - 2}$：**
> 歸納證明對 $e \ge 3$ 有 $5^{2^{e - 3}} = 1 + 2^{e - 1}u$（$u$ 為奇數）：$e = 3$ 時 $5^1 = 1 + 2^2 \cdot 1$；平方得 $5^{2^{e - 2}} = 1 + 2^e(u + 2^{e - 2}u^2)$，因 $e - 2 \ge 1$ 故括號內仍為奇數。寫 $u = 2q + 1$ 得 $5^{2^{e - 3}} \equiv 1 + 2^{e - 1} \not\equiv 1 \pmod{2^e}$，所以 $\operatorname{ord}_{2^e}(5) \nmid 2^{e - 3}$，迫使 $\operatorname{ord}_{2^e}(5) = 2^{e - 2}$，結合 $\lambda(2^e) \mid 2^{e - 2}$ 即得：
> $$\lambda(2^e) = 2^{e - 2} = \frac{1}{2}\varphi(2^e)$$
>
> **3. 相異奇質數 $n = pq$：**
> 套用 CRT 歸約與 $e = 1$ 的結果（$\lambda(p) = p - 1$、$\lambda(q) = q - 1$）：
> $$\lambda(pq) = \operatorname{lcm}(p - 1, q - 1) = \frac{(p - 1)(q - 1)}{\gcd(p - 1, q - 1)} = \frac{\varphi(pq)}{\gcd(p - 1, q - 1)}$$
> 因為 $p, q$ 為奇質數，$p - 1$ 與 $q - 1$ 皆為偶數，故 $\gcd(p - 1, q - 1) \ge 2$，從而 $\lambda(pq) \le \frac{1}{2}\varphi(pq)$。

這也是現代 RSA 實作偏好以 $\lambda(n) = \operatorname{lcm}(p - 1, q - 1)$ 取代 $\varphi(n)$ 來求私鑰 $d \equiv e^{-1} \pmod{\lambda(n)}$ 的原因：指數更緊緻、依然保證與 $n$ 互質者全體歸 $1$。下一篇，我們正式把全部拼圖組裝成完整的 **RSA 密碼系統**！

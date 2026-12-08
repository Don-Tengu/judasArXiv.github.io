---
title: "陪集、拉格朗日定理與群指數：有限群裡的週期與整除律"
subtitle: "從子群判別法與等價類陪集分割出發，推導元素階數與讓全體元素同步回到單位元的最小指數"
slug: "cosets-lagrange-and-exponent"
lang: "zh-Hant"
date: "2026-12-08"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 05"
order: 5
summary: "完整證明一步子群檢驗法、陪集分割與拉格朗日定理（Lagrange's theorem）、元素階數整除準則與冪的階公式，以及有限交換群的群指數（group exponent）定理。"
sources:
  - wiki/notes/subgroup.md
  - wiki/notes/coset.md
  - wiki/notes/order-of-an-element.md
  - wiki/notes/cyclic-group.md
  - wiki/notes/group-exponent.md
---

# 陪集、拉格朗日定理與群指數：有限群裡的週期與整除律

上一篇我們把模 $n$ 可逆元素收進了**單位群（unit group）** $(\mathbb{Z}/n\mathbb{Z})^\times$。接下來一個決定密碼學能否運作的核心問題是：**在一個有限群 $G$ 裡反覆對元素做次方，什麼時候會繞回單位元 $e$？**

答案藏在群內部的分割幾何裡——透過**子群（subgroup）**與**陪集（coset）**，我們將建立群論最重要的計數定理：**拉格朗日定理（Lagrange's theorem）**，並精細化為**群指數（group exponent）**。

---

## 一、子群（Subgroup）與一步檢驗法

在群 $(G, \cdot, e)$ 中，若子集 $H \subseteq G$ 在同一個運算 $\cdot$ 下本身也構成一個群，則稱 $H$ 為 $G$ 的**子群**，記作 $H \le G$。

> [!THEOREM] 定理 1：一步子群檢驗法（One-Step Subgroup Test）
> 子集 $H \subseteq G$ 是子群（$H \le G$），**若且唯若**：
>
> $$H \neq \emptyset \quad \text{且} \quad \forall a, b \in H,\; a \cdot b^{-1} \in H$$

> [!PROOF] 證明
> - **（$\Rightarrow$）：** 若 $H \le G$，則 $e \in H$（故 $H \neq \emptyset$），且對任意 $a, b \in H$，反元素 $b^{-1} \in H$ 與封閉性給出 $a \cdot b^{-1} \in H$。
> - **（$\Leftarrow$）：** 假設條件成立。任取 $x \in H$，令 $a = b = x$ 得 $e = x \cdot x^{-1} \in H$；對任意 $a \in H$ 取 $(e, a)$ 得 $a^{-1} = e \cdot a^{-1} \in H$；再對任意 $a, b \in H$ 因 $b^{-1} \in H$ 而有 $a \cdot b = a \cdot (b^{-1})^{-1} \in H$（結合律繼承自 $G$）。

**關鍵例子（循環子群，Cyclic Subgroup）：** 對任何 $g \in G$，$\langle g \rangle = \{g^k : k \in \mathbb{Z}\}$ 滿足 $g^j (g^k)^{-1} = g^{j - k} \in \langle g \rangle$，因此 $\langle g \rangle \le G$。若整個群 $G = \langle g \rangle$ 可由單一元素生成，則稱 $G$ 為**循環群（cyclic group）**。

---

## 二、陪集（Coset）與拉格朗日定理（Lagrange's Theorem）

給定子群 $H \le G$ 與元素 $g \in G$，定義 $H$ 的**左陪集（left coset）**為 $gH = \{gh : h \in H\}$（對稱地，右陪集為 $Hg = \{hg : h \in H\}$）。

> [!THEOREM] 定理 2：陪集分割與拉格朗日定理（Lagrange's Theorem）
> 1. **陪集相等準則：** 對所有 $a, b \in G$，$aH = bH \iff a^{-1}b \in H$。
> 2. **分割與等大小：** 所有相異左陪集 $\{gH : g \in G\}$ 將 $G$ 分割為互不相交的子集，且每個陪集大小皆等於 $\lvert H \rvert$。
> 3. **拉格朗日定理：** 若 $G$ 為有限群，設相異左陪集共有 $[G : H]$ 個（稱為 $H$ 在 $G$ 中的**指數（index）**），則：
>    $$\lvert G \rvert = [G : H] \cdot \lvert H \rvert$$
>    特別地，$\lvert H \rvert$ 永遠整除 $\lvert G \rvert$。

> [!PROOF] 證明
> 1. **相等準則：**
>    - ($\Rightarrow$) 因 $e \in H$，$b = be \in bH = aH$，故 $b = ah$（$h \in H$），得 $a^{-1}b = h \in H$。
>    - ($\Leftarrow$) 若 $a^{-1}b = h_0 \in H$，則對任意 $h \in H$ 有 $bh = a(h_0 h) \in aH$（$bH \subseteq aH$）；對稱地 $b^{-1}a = h_0^{-1} \in H$ 給出 $aH \subseteq bH$，故 $aH = bH$。
> 2. **等價類分割：** 定義關係 $a \sim b \iff a^{-1}b \in H$：
>    - **自反性：** $a^{-1}a = e \in H$。
>    - **對稱性：** $a^{-1}b \in H \implies b^{-1}a = (a^{-1}b)^{-1} \in H$。
>    - **遞移性：** $a^{-1}b \in H \;\land\; b^{-1}c \in H \implies a^{-1}c = (a^{-1}b)(b^{-1}c) \in H$。
>    元素 $a$ 的等價類恰為 $[a]_\sim = \{b \in G : a^{-1}b \in H\} = aH$，因此相異左陪集構成 $G$ 的分割（覆蓋全體且兩兩不交）。
> 3. **等勢雙射與計數：** 對每個 $g \in G$，左平移映射 $\lambda_g : H \to gH$（$\lambda_g(h) = gh$）顯然滿射；若 $gh_1 = gh_2$，左消去 $g$ 得 $h_1 = h_2$，故為雙射，因此 $\lvert gH \rvert = \lvert H \rvert$。將 $G$ 分割為 $[G : H]$ 個大小皆為 $\lvert H \rvert$ 的不交陪集，即得 $\lvert G \rvert = [G : H] \cdot \lvert H \rvert$。

---

## 三、元素的階（Order of an Element）

在群 $(G, \cdot, e)$ 中，元素 $g \in G$ 的**階（order）** $\operatorname{ord}(g)$ 定義為使 $g^d = e$ 成立的最小正整數 $d$（若無則為 $\infty$）。

> [!THEOREM] 定理 3：有限群中元素階的四大性質
> 設 $G$ 為有限群，$g \in G$：
> 1. **有限階存在且 $g^m = e \iff \operatorname{ord}(g) \mid m$。**
> 2. **循環子群大小：** $\lvert \langle g \rangle \rvert = \operatorname{ord}(g)$。
> 3. **拉格朗日推論：** $\operatorname{ord}(g) \mid \lvert G \rvert$，進而**對所有 $g \in G$ 皆有 $g^{\lvert G \rvert} = e$**。
> 4. **冪的階公式：** 若 $\operatorname{ord}(g) = d$ 且 $k \in \mathbb{Z}$，則 $\operatorname{ord}(g^k) = \dfrac{d}{\gcd(d, k)}$。

> [!PROOF] 證明
> 1. **存在性與整除準則：** 設 $\lvert G \rvert = n < \infty$。$n + 1$ 個元素 $g^0, g^1, \dots, g^n$ 必有兩個相等（**鴿籠原理（pigeonhole principle）**），即 $g^i = g^j$（$0 \le i < j \le n$），得 $g^{j - i} = e$（$1 \le j - i \le n$），故 $\operatorname{ord}(g) = d \le n$ 存在。對任意 $m \in \mathbb{Z}$：若 $m = kd$ 則 $g^m = (g^d)^k = e$；反之若 $g^m = e$，由歐幾里得除法寫 $m = qd + r$（$0 \le r < d$），得 $g^r = g^m (g^d)^{-q} = e$，由 $d$ 的最小性迫使 $r = 0$，即 $d \mid m$。
> 2. **$\lvert \langle g \rangle \rvert = d$：** $S = \{e, g, \dots, g^{d-1}\}$ 中兩兩相異（若 $g^i = g^j$ 且 $0 \le i < j < d$ 則 $g^{j-i}=e$ 矛盾），且任何 $g^k$ 寫 $k = qd + r$（$0 \le r < d$）皆有 $g^k = g^r \in S$，故 $\langle g \rangle = S$、$\lvert \langle g \rangle \rvert = d$。
> 3. **$\operatorname{ord}(g) \mid \lvert G \rvert$：** 對子群 $\langle g \rangle \le G$ 套用拉格朗日定理得 $\lvert \langle g \rangle \rvert \mid \lvert G \rvert$，即 $\operatorname{ord}(g) \mid \lvert G \rvert$，再由性質 1 得 $g^{\lvert G \rvert} = e$。
> 4. **冪的階：** 令 $g_0 = \gcd(d, k)$、$d' = d/g_0$、$k' = k/g_0$（故 $\gcd(d', k') = 1$）。對任意 $m \in \mathbb{Z}_{>0}$，由性質 1：
>    $$(g^k)^m = e \iff d \mid km \iff d' \mid k'm$$
>    若 $d' \mid m$ 顯然 $d' \mid k'm$；反之由第二篇貝祖等式，$x d' + y k' = 1 \implies m = x d' m + y(k'm)$，故 $d' \mid k'm \implies d' \mid m$。因此 $\{m \in \mathbb{Z}_{>0} : (g^k)^m = e\} = \{q d' : q \in \mathbb{Z}_{>0}\}$，最小正元素即 $\operatorname{ord}(g^k) = d' = \dfrac{d}{\gcd(d, k)}$。

---

## 四、群指數（Group Exponent）：全體同步回到 $e$ 的最小次方

對有限群 $G$，雖然我們剛證完 $g^{\lvert G \rvert} = e$，但 $\lvert G \rvert$ 不一定是「最小」能讓所有元素同時歸位到 $e$ 的指數。定義群 $G$ 的**群指數（exponent）**為：

$$\exp(G) = \min\bigl\{m \in \mathbb{Z}_{>0} : \forall g \in G,\; g^m = e\bigr\}$$

> [!THEOREM] 定理 4：群指數的基本定理
> 設 $G$ 為有限群（特別考慮有限直積與有限阿貝爾群）：
> 1. **最小公倍數公式：** $(\forall g \in G,\; g^m = e) \iff \exp(G) \mid m$，且：
>    $$\exp(G) = \operatorname{lcm}\bigl\{\operatorname{ord}(g) : g \in G\bigr\} \;\Big|\; \lvert G \rvert$$
> 2. **同構不變性與直積：** 若 $G \cong H$，則 $\exp(G) = \exp(H)$；對直積群：
>    $$\exp(G_1 \times \dots \times G_k) = \operatorname{lcm}\bigl(\exp(G_1), \dots, \exp(G_k)\bigr)$$
> 3. **有限阿貝爾群的可達性：** 在任何有限阿貝爾群 $G$ 中，必存在某個元素 $g \in G$ 滿足 $\operatorname{ord}(g) = \exp(G)$。

> [!PROOF] 證明
> 1. **整除與 $\operatorname{lcm}$ 公式：** 令 $\lambda = \exp(G)$。若 $\lambda \mid m$（$m = k\lambda$），則 $g^m = (g^\lambda)^k = e$；反之若 $\forall g, g^m = e$，寫 $m = q\lambda + r$（$0 \le r < \lambda$），得 $\forall g, g^r = g^m (g^\lambda)^{-q} = e$，由 $\lambda$ 最小性迫使 $r = 0$，即 $\lambda \mid m$。因 $g^m = e \iff \operatorname{ord}(g) \mid m$，故 $\forall g,\; g^m = e \iff \operatorname{lcm}\{\operatorname{ord}(g)\} \mid m$，取最小正整數得 $\exp(G) = \operatorname{lcm}\{\operatorname{ord}(g) : g \in G\}$。再對 $m = \lvert G \rvert$ 套用 $g^{\lvert G \rvert} = e$，即得 $\exp(G) \mid \lvert G \rvert$。
> 2. **同構與直積：** 由第四篇群同構保持冪運算且為雙射，$\exp(G) = \exp(H)$。對直積 $G = \prod_{i=1}^k G_i$：
>    $$\forall (g_1,\dots,g_k),\; (g_1,\dots,g_k)^m = (e_1,\dots,e_k) \iff \forall i,\; \exp(G_i) \mid m \iff \operatorname{lcm}\bigl(\exp(G_1),\dots,\exp(G_k)\bigr) \mid m$$
>    取最小正 $m$ 即得直積公式。
> 3. **有限阿貝爾群可達性：** 先證**互質階可相乘**：在阿貝爾群中設 $\operatorname{ord}(a) = r$、$\operatorname{ord}(b) = s$ 且 $\gcd(r, s) = 1$，令 $m = \operatorname{ord}(ab)$。顯然 $(ab)^{rs} = (a^r)^s (b^s)^r = e \implies m \mid rs$；另一方面 $(ab)^m = e \implies a^m = b^{-m} \implies a^{ms} = (b^s)^{-m} = e \implies r \mid ms$，由第二篇貝祖等式（$\gcd(r,s)=1$）得 $r \mid m$，對稱亦得 $s \mid m$，故 $rs \mid m$，即 $\operatorname{ord}(ab) = rs$。
>
>    將 $\exp(G) = \prod_{i=1}^t q_i^{c_i}$ 作質因數分解。因 $\exp(G) = \operatorname{lcm}\{\operatorname{ord}(x)\}$，每個質數冪 $q_i^{c_i}$ 必整除某個 $x_i \in G$ 的階 $\operatorname{ord}(x_i)$。令 $g_i = x_i^{\operatorname{ord}(x_i)/q_i^{c_i}}$，由定理 3(4) 得 $\operatorname{ord}(g_i) = q_i^{c_i}$。由於諸 $q_i^{c_i}$ 兩兩互質，乘積 $g = \prod_{i=1}^t g_i$ 滿足 $\operatorname{ord}(g) = \prod_{i=1}^t q_i^{c_i} = \exp(G)$。

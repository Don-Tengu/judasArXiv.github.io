---
title: "代數結構階梯：從群、環到有限體與同構"
subtitle: "用公理逐層搭建單運算與雙運算結構，正式定義剩餘類環 Z/nZ、單位群與結構保持映射"
slug: "algebraic-ladder-groups-rings-fields"
lang: "zh-Hant"
date: "2026-12-08"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 04"
order: 4
summary: "整理 Magma → Group → Ring → Field 的公理階梯，證明單位元／反元素唯一性、整環消去律、Z/nZ 與單位群結構，以及群同態與環同態的保持性質。"
sources:
  - wiki/notes/algebraic-structure.md
  - wiki/notes/magma.md
  - wiki/notes/semigroup.md
  - wiki/notes/monoid.md
  - wiki/notes/group.md
  - wiki/notes/abelian-group.md
  - wiki/notes/rng.md
  - wiki/notes/ring.md
  - wiki/notes/commutative-ring.md
  - wiki/notes/integral-domain.md
  - wiki/notes/division-ring.md
  - wiki/notes/field.md
  - wiki/notes/integers-modulo-n.md
  - wiki/notes/unit-group.md
  - wiki/notes/group-homomorphism.md
  - wiki/notes/group-isomorphism.md
  - wiki/notes/ring-homomorphism.md
  - wiki/notes/ring-isomorphism.md
---

# 代數結構階梯：從群、環到有限體與同構

前三篇我們一直在「整數與餘數」的具體集合裡運算。從這一篇開始，我們把共通的運算規則抽離出來，建立一套精準的**代數結構（algebraic structure）**語言：每往上加一條公理（axiom），就換來一批對所有滿足該公理的系統都通用的定理。

---

## 一、單一運算的階梯：從原群到阿貝爾群

設 $S$ 為非空集合，搭配一個二元運算 $\cdot : S \times S \to S$（輸出仍在 $S$ 內，稱為**封閉性（closure）**）：

| 結構（Structure） | 新增公理（Added Axiom） | 核心意義與例子 |
| :--- | :--- | :--- |
| **原群（Magma）** | 封閉性（Closure） | 運算結果不跑出 $S$，如 $(\mathbb{Z}, -)$（不滿足結合律）。 |
| **半群（Semigroup）** | **結合律（Associativity）**：$(a\cdot b)\cdot c = a\cdot(b\cdot c)$ | 括號位置不影響結果，如 $(\mathbb{Z}_{>0}, +)$（無單位元）。 |
| **么半群（Monoid）** | **單位元（Identity）**：$\exists e \in S,\; e\cdot a = a\cdot e = a$ | 如 $(\mathbb{N}, +, 0)$ 與 $(\mathbb{Z}, \cdot, 1)$。 |
| **群（Group）** | **反元素（Inverses）**：$\forall a,\; \exists a^{-1},\; a\cdot a^{-1} = a^{-1}\cdot a = e$ | 每個動作皆可逆，如 $(\mathbb{Z}, +, 0)$、可逆矩陣 $\mathrm{GL}_2(\mathbb{R})$。 |
| **阿貝爾群（Abelian Group）** | **交換律（Commutativity）**：$a\cdot b = b\cdot a$ | 運算順序可交換，如 $(\mathbb{Z}, +, 0)$（而一般矩陣乘法不交換）。 |

> [!THEOREM] 定理 1：群內單位元與反元素唯一性及消去律
> 1. 在任何么半群中，單位元 $e$ 唯一。
> 2. 在任何群 $(G, \cdot, e)$ 中，每個 $a \in G$ 的反元素 $a^{-1}$ 唯一，滿足 $(a \cdot b)^{-1} = b^{-1} \cdot a^{-1}$，且左右消去律成立（$a \cdot b = a \cdot c \implies b = c$）。

> [!PROOF] 證明
> 1. **單位元唯一：** 若 $e, e'$ 皆為單位元，則 $e = e \cdot e' = e'$。
> 2. **反元素唯一：** 若 $x, y$ 皆滿足 $a \cdot x = e$ 與 $y \cdot a = e$，則 $y = y \cdot e = y \cdot (a \cdot x) = (y \cdot a) \cdot x = e \cdot x = x$。
> 3. **穿脫律（$(ab)^{-1} = b^{-1}a^{-1}$）：** $(ab)(b^{-1}a^{-1}) = a(bb^{-1})a^{-1} = aea^{-1} = e$，對稱亦成立，由唯一性即得。
> 4. **消去律：** 若 $a \cdot b = a \cdot c$，左乘 $a^{-1}$ 得 $b = (a^{-1}a)b = a^{-1}(ab) = a^{-1}(ac) = (a^{-1}a)c = c$。

---

## 二、雙運算的階梯：從偽環、環到體

當集合同時擁有加法 $+$ 與乘法 $\cdot$ 時，透過**分配律（distributivity）**連結兩種運算：

1. **偽環（Rng）：** $(R, +, 0)$ 為阿貝爾群，$(R, \cdot)$ 為半群，且滿足左右分配律 $a(b+c) = ab+ac$、$(a+b)c = ac+bc$（無須乘法單位元 $1$，如 $2\mathbb{Z}$）。
2. **環（Ring）：** 補上乘法單位元 $1$ 的偽環（即 $(R, \cdot, 1)$ 為么半群），如 $\mathbb{Z}$ 與矩陣環 $M_2(\mathbb{R})$。
3. **交換環（Commutative Ring）：** 乘法同時滿足 $ab = ba$。
4. **整環（Integral Domain）：** 非零交換環（$1 \neq 0$）且**無零因子（no zero divisors）**：$ab = 0 \implies a = 0 \;\text{或}\; b = 0$。
5. **除環（Division Ring）與體（Field）：** 在非零環中若每個非零元素都有乘法反元素，稱為**除環**（如非交換的四元數 $\mathbb{H}$）；若乘法同時可交換，則稱為**體**（如 $\mathbb{Q}, \mathbb{R}, \mathbb{C}$）。

> [!THEOREM] 定理 2：雙運算結構的基本性質
> 1. 在任何偽環中，$\forall a, b \in R,\; 0 \cdot a = a \cdot 0 = 0$ 且 $(-a) \cdot b = -(a \cdot b) = a \cdot (-b)$。
> 2. 非零交換環 $R$ 是整環，**若且唯若**非零元素滿足乘法消去律（$c \neq 0 \;\land\; ca = cb \implies a = b$）。
> 3. 每個除環（特別是每個體）必無零因子，因此每個體都是整環。

> [!PROOF] 證明
> 1. **零乘積與符號律：** 由分配律與 $0 + 0 = 0$ 得 $0 \cdot a = (0 + 0)\cdot a = 0\cdot a + 0\cdot a$，在加法群 $(R, +, 0)$ 消去 $0\cdot a$ 得 $0 \cdot a = 0$（對稱有 $a\cdot 0 = 0$）。又 $ab + (-a)b = (a + (-a))b = 0\cdot b = 0$，故 $(-a)b = -(ab)$。
> 2. **整環 $\iff$ 消去律：**
>    - ($\Rightarrow$) 若 $c \neq 0$ 且 $ca = cb$，則 $c(a - b) = 0$；因無零因子且 $c \neq 0$，故 $a - b = 0 \implies a = b$。
>    - ($\Leftarrow$) 若 $ab = 0$ 且 $a \neq 0$，則 $ab = a \cdot 0$，消去 $a$ 得 $b = 0$。
> 3. **除環／體無零因子：** 若 $ab = 0$ 且 $a \neq 0$，左乘反元素 $a^{-1}$ 得 $b = (a^{-1}a)b = a^{-1}(ab) = a^{-1}\cdot 0 = 0$。

---

## 三、回到同餘：剩餘類環 $\mathbb{Z}/n\mathbb{Z}$ 與單位群 $(\mathbb{Z}/n\mathbb{Z})^\times$

現在用剛建立的代數語言重新審視前幾篇的模 $n$ 整數。給定 $n \in \mathbb{Z}_{>0}$，定義 $a$ 的**剩餘類（residue class）**為 $[a]_n = \{b \in \mathbb{Z} : b \equiv a \pmod{n}\}$，並令：

$$\mathbb{Z}/n\mathbb{Z} = \bigl\{[0]_n, [1]_n, \dots, [n - 1]_n\bigr\}$$

在一般環 $(R, +, \cdot, 0, 1)$ 中，稱有乘法反元素的元素為**單位（unit）**，所有單位組成的集合記為 $R^\times = \{u \in R : \exists v \in R,\; uv = vu = 1\}$。

> [!THEOREM] 定理 3：$\mathbb{Z}/n\mathbb{Z}$ 與 $(\mathbb{Z}/n\mathbb{Z})^\times$ 的代數結構
> 1. $\lvert \mathbb{Z}/n\mathbb{Z} \rvert = n$，且 $[a]_n + [b]_n = [a+b]_n$、$[a]_n \cdot [b]_n = [ab]_n$ 構成一個交換環。
> 2. 對任何環 $R$，$(R^\times, \cdot, 1)$ 構成一個群（交換環時為阿貝爾群）。特別地：
>    $$(\mathbb{Z}/n\mathbb{Z})^\times = \bigl\{[a]_n \in \mathbb{Z}/n\mathbb{Z} : \gcd(a, n) = 1\bigr\}$$
> 3. 對 $n \ge 2$：當 $n = p$ 為質數時，$\mathbb{Z}/p\mathbb{Z}$ 為**有限體（finite field）** $\mathbb{F}_p$；當 $n = ab$（$1 < a, b < n$）為合數時，$\mathbb{Z}/n\mathbb{Z}$ 有零因子，既非整環也非體。

> [!PROOF] 證明
> 1. **精確大小與交換環：** 由第一篇歐幾里得除法，$a = qn + r$（$0 \le r < n$）得 $[a]_n = [r]_n$；而若 $0 \le r_1 < r_2 < n$，則 $0 < r_2 - r_1 < n$，故 $n \nmid (r_2 - r_1)$ 即 $[r_1]_n \neq [r_2]_n$，所以 $\lvert \mathbb{Z}/n\mathbb{Z} \rvert = n$。由第一篇算術相容性，$+$ 與 $\cdot$ 不依賴代表元選取（良定義），結合律、交換律、分配律與單位元 $[0]_n, [1]_n$ 皆由 $\mathbb{Z}$ 繼承。
> 2. **$R^\times$ 成群與互質準則：** $1 \cdot 1 = 1 \implies 1 \in R^\times$；若 $u_1, u_2 \in R^\times$，則 $(u_1 u_2)(u_2^{-1} u_1^{-1}) = 1$（封閉性）；結合律繼承自 $(R, \cdot, 1)$，且每個 $u \in R^\times$ 有雙邊反元素 $u^{-1} \in R^\times$。對 $\mathbb{Z}/n\mathbb{Z}$ 而言，$[a]_n [x]_n = [1]_n \iff ax \equiv 1 \pmod{n}$，由第三篇定理 2 恰等價於 $\gcd(a, n) = 1$。
> 3. **質數與合數模數：** 若 $n = p$ 為質數，每個 $1 \le a < p$ 皆滿足 $\gcd(a, p) = 1$，故所有非零類皆可逆，$\mathbb{Z}/p\mathbb{Z}$ 為體；若 $n = ab$（$1 < a, b < n$），則 $[a]_n \neq [0]_n$、$[b]_n \neq [0]_n$ 卻有 $[a]_n[b]_n = [n]_n = [0]_n$，存在零因子。

---

## 四、同態（Homomorphism）與同構（Isomorphism）

最後，我們定義如何在不同群或不同環之間「搬運結構」——這是理解中國剩餘定理與分類群構造的必備工具：

- **群同態（Group Homomorphism）：** 兩群 $(G, \cdot, e_G)$ 與 $(H, \star, e_H)$ 間的映射 $\phi : G \to H$ 若滿足 $\forall x, y \in G,\; \phi(x \cdot y) = \phi(x) \star \phi(y)$，稱為群同態；若 $\phi$ 同時為**雙射（bijection，即單射且滿射）**，則稱為**群同構（group isomorphism）**，記作 $G \cong H$。
- **環同態（Ring Homomorphism）：** 兩環間的映射 $\phi : R \to S$ 滿足 $\phi(a + b) = \phi(a) + \phi(b)$、$\phi(ab) = \phi(a)\phi(b)$ 且 $\phi(1_R) = 1_S$，稱為環同態；若為雙射，則稱為**環同構（ring isomorphism）**，記作 $R \cong S$。

> [!THEOREM] 定理 4：同態與同構的保持性質
> 1. 任何群同態自動保持單位元（$\phi(e_G) = e_H$）與反元素（$\phi(x^{-1}) = \phi(x)^{-1}$）。
> 2. 任何環同態自動保持加法零元（$\phi(0_R) = 0_S$）與負元，且必將單位群映入單位群，即限制為群同態 $\phi\big|_{R^\times} : R^\times \to S^\times$。
> 3. 若 $\phi$ 為群同構（或環同構），其反函數 $\phi^{-1}$ 亦為群同構（或環同構）；特別地，環同構 $R \cong S$ 必誘導出單位群同構 $R^\times \cong S^\times$。

> [!PROOF] 證明
> 1. **群同態保單位元與反元素：** $\phi(e_G)\star\phi(e_G) = \phi(e_G \cdot e_G) = \phi(e_G) = \phi(e_G)\star e_H$，左消去 $\phi(e_G)$ 得 $\phi(e_G) = e_H$。又 $\phi(x)\star\phi(x^{-1}) = \phi(x\cdot x^{-1}) = \phi(e_G) = e_H$（對稱亦然），故 $\phi(x^{-1}) = \phi(x)^{-1}$。
> 2. **環同態限制至單位群：** 因 $\phi$ 對加法構成群同態，由 1 自動得 $\phi(0_R) = 0_S$ 與 $\phi(-a) = -\phi(a)$（注意 $\phi(1_R) = 1_S$ 不可省略，例如零映射 $\phi(x) = 0_S$ 保持 $+, \cdot$ 卻在 $1_S \neq 0_S$ 時不保 $1$）。對任意 $u \in R^\times$：
>    $$\phi(u)\phi(u^{-1}) = \phi(uu^{-1}) = \phi(1_R) = 1_S, \qquad \phi(u^{-1})\phi(u) = \phi(u^{-1}u) = \phi(1_R) = 1_S$$
>    故 $\phi(u) \in S^\times$ 且 $\phi(u)^{-1} = \phi(u^{-1})$，因此 $\phi\big|_{R^\times} : R^\times \to S^\times$ 為群同態。
> 3. **反函數與單位群同構：** 對任意 $u = \phi(x), v = \phi(y)$，$\phi(x \cdot y) = u \star v \implies \phi^{-1}(u \star v) = x \cdot y = \phi^{-1}(u)\cdot\phi^{-1}(v)$（環同構同理保 $+, \cdot$，且由 $\phi(1_R) = 1_S$ 得 $\phi^{-1}(1_S) = 1_R$）。當 $\phi : R \to S$ 為環同構時，分別限制 $\phi$ 與 $\phi^{-1}$ 到 $R^\times$ 與 $S^\times$，即構成互逆的群同構 $R^\times \cong S^\times$。

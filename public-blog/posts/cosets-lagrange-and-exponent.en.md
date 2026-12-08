---
title: "Cosets, Lagrange's Theorem, and Group Exponents"
subtitle: "How coset partitions force element orders to divide the group size, and finding the smallest universal exponent"
slug: "cosets-lagrange-and-exponent"
lang: "en"
date: "2026-12-08"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 05"
order: 5
summary: "Proves the one-step subgroup test, coset partitioning, Lagrange's theorem, element order divisibility and power-order formulas, and key properties of the group exponent including attainment in finite abelian groups."
sources:
  - wiki/notes/subgroup.md
  - wiki/notes/coset.md
  - wiki/notes/order-of-an-element.md
  - wiki/notes/cyclic-group.md
  - wiki/notes/group-exponent.md
---

# Cosets, Lagrange's Theorem, and Group Exponents

In Post 04 we framed the invertible residues modulo $n$ as a finite abelian **unit group** $(\mathbb{Z}/n\mathbb{Z})^\times$. A central question now drives everything forward: **inside a finite group $G$, when do repeated powers of an element cycle back to the identity $e$?**

The answer comes from partitioning $G$ into **cosets** of a **subgroup**, yielding **Lagrange's theorem** and its sharper sibling, the **group exponent**.

---

## 1. Subgroups & the One-Step Test

A subset $H \subseteq G$ of a group $(G, \cdot, e)$ is a **subgroup** ($H \le G$) if $H$ forms a group under the same operation $\cdot$.

> [!THEOREM] Theorem 1: One-Step Subgroup Test
> A subset $H \subseteq G$ is a subgroup ($H \le G$) **if and only if**:
>
> $$H \neq \emptyset \quad \text{and} \quad \forall a, b \in H,\; a \cdot b^{-1} \in H$$

> [!PROOF] Proof
> - **($\Rightarrow$):** If $H \le G$, then $e \in H$ ($H \neq \emptyset$), and for $a, b \in H$, inverses and closure give $b^{-1} \in H$ and $a \cdot b^{-1} \in H$.
> - **($\Leftarrow$):** Pick $x \in H$; setting $a = b = x$ yields $e = x \cdot x^{-1} \in H$. Setting $(e, a)$ gives $a^{-1} = e \cdot a^{-1} \in H$. Finally, for $a, b \in H$, $b^{-1} \in H$ implies $a \cdot b = a \cdot (b^{-1})^{-1} \in H$ (associativity inherits from $G$).

**Key example (cyclic subgroup):** For any $g \in G$, $\langle g \rangle = \{g^k : k \in \mathbb{Z}\}$ satisfies $g^j (g^k)^{-1} = g^{j - k} \in \langle g \rangle$, so $\langle g \rangle \le G$. If $G = \langle g \rangle$, $G$ is called a **cyclic group**.

---

## 2. Cosets & Lagrange's Theorem

Given $H \le G$ and $g \in G$, the **left coset** of $H$ by $g$ is $gH = \{gh : h \in H\}$ (symmetrically, right coset $Hg = \{hg : h \in H\}$).

> [!THEOREM] Theorem 2: Coset Partition & Lagrange's Theorem
> 1. **Equality criterion:** For all $a, b \in G$, $aH = bH \iff a^{-1}b \in H$.
> 2. **Partition & equal size:** Distinct left cosets $\{gH : g \in G\}$ partition $G$, and every coset has size $\lvert gH \rvert = \lvert H \rvert$.
> 3. **Lagrange's theorem:** If $G$ is finite and $[G : H]$ denotes the number of distinct left cosets (the **index** of $H$ in $G$), then:
>    $$\lvert G \rvert = [G : H] \cdot \lvert H \rvert$$
>    Hence $\lvert H \rvert$ always divides $\lvert G \rvert$.

> [!PROOF] Proof
> 1. **Equality criterion:**
>    - ($\Rightarrow$) Since $e \in H$, $b = be \in bH = aH$, so $b = ah$ for some $h \in H$, giving $a^{-1}b = h \in H$.
>    - ($\Leftarrow$) If $a^{-1}b = h_0 \in H$, then $bh = a(h_0 h) \in aH$ for all $h \in H$ ($bH \subseteq aH$); symmetrically $b^{-1}a = h_0^{-1} \in H$ gives $aH \subseteq bH$, so $aH = bH$.
> 2. **Equivalence relation & partition:** Define $a \sim b \iff a^{-1}b \in H$:
>    - **Reflexive:** $a^{-1}a = e \in H$.
>    - **Symmetric:** $a^{-1}b \in H \implies b^{-1}a = (a^{-1}b)^{-1} \in H$.
>    - **Transitive:** $a^{-1}b \in H \;\land\; b^{-1}c \in H \implies a^{-1}c = (a^{-1}b)(b^{-1}c) \in H$.
>    The equivalence class of $a$ is $[a]_\sim = \{b \in G : a^{-1}b \in H\} = aH$, so distinct left cosets partition $G$.
> 3. **Bijection & counting:** For each $g \in G$, left translation $\lambda_g : H \to gH$ ($\lambda_g(h) = gh$) is surjective by definition and injective by left cancellation ($gh_1 = gh_2 \implies h_1 = h_2$), so $\lvert gH \rvert = \lvert H \rvert$. Partitioning $G$ into $[G : H]$ disjoint cosets of size $\lvert H \rvert$ gives $\lvert G \rvert = [G : H] \cdot \lvert H \rvert$.

---

## 3. Order of an Element

The **order** of an element $g \in G$, written $\operatorname{ord}(g)$, is the smallest positive integer $d$ such that $g^d = e$ (or $\infty$ if none exists).

> [!THEOREM] Theorem 3: Element Orders in Finite Groups
> Let $G$ be a finite group and $g \in G$:
> 1. **Existence & divisibility:** $\operatorname{ord}(g) < \infty$, and $g^m = e \iff \operatorname{ord}(g) \mid m$.
> 2. **Cyclic subgroup size:** $\lvert \langle g \rangle \rvert = \operatorname{ord}(g)$.
> 3. **Divisibility of group order:** $\operatorname{ord}(g) \mid \lvert G \rvert$, and consequently **$g^{\lvert G \rvert} = e$ for every $g \in G$**.
> 4. **Order of a power:** If $\operatorname{ord}(g) = d$ and $k \in \mathbb{Z}$, then $\operatorname{ord}(g^k) = \dfrac{d}{\gcd(d, k)}$.

> [!PROOF] Proof
> 1. **Existence & divisibility:** Let $\lvert G \rvert = n < \infty$. Among the $n + 1$ powers $g^0, g^1, \dots, g^n$, the pigeonhole principle gives $g^i = g^j$ ($0 \le i < j \le n$), so $g^{j - i} = e$ with $1 \le j - i \le n$; thus $\operatorname{ord}(g) = d \le n$ exists. For any $m \in \mathbb{Z}$, $m = kd \implies g^m = (g^d)^k = e$. Conversely, if $g^m = e$, write $m = qd + r$ ($0 \le r < d$) to get $g^r = g^m (g^d)^{-q} = e$; minimality of $d$ forces $r = 0$, i.e., $d \mid m$.
> 2. **$\lvert \langle g \rangle \rvert = d$:** Elements of $S = \{e, g, \dots, g^{d-1}\}$ are distinct (otherwise $g^{j-i} = e$ for $1 \le j - i < d$), and any $g^k$ with $k = qd + r$ ($0 \le r < d$) equals $g^r \in S$. Thus $\langle g \rangle = S$ and $\lvert \langle g \rangle \rvert = d$.
> 3. **$\operatorname{ord}(g) \mid \lvert G \rvert$:** Applying Lagrange's theorem to $\langle g \rangle \le G$ gives $\operatorname{ord}(g) = \lvert \langle g \rangle \rvert \mid \lvert G \rvert$, so part 1 yields $g^{\lvert G \rvert} = e$.
> 4. **Order of $g^k$:** Set $g_0 = \gcd(d, k)$, $d' = d/g_0$, and $k' = k/g_0$ (so $\gcd(d', k') = 1$). For any $m \in \mathbb{Z}_{>0}$, part 1 gives:
>    $$(g^k)^m = e \iff d \mid km \iff d' \mid k'm$$
>    If $d' \mid m$, then $d' \mid k'm$; conversely, Bézout's identity (Post 02) gives $x d' + y k' = 1 \implies m = x d' m + y(k'm)$, so $d' \mid k'm \implies d' \mid m$. Hence $\{m \in \mathbb{Z}_{>0} : (g^k)^m = e\} = \{q d' : q \in \mathbb{Z}_{>0}\}$, whose minimum is $\operatorname{ord}(g^k) = d' = \dfrac{d}{\gcd(d, k)}$.

---

## 4. The Group Exponent $\exp(G)$

For a finite group $G$, $g^{\lvert G \rvert} = e$ always holds, yet $\lvert G \rvert$ need not be the *smallest* positive power sending every element to $e$ simultaneously. Define the **group exponent**:

$$\exp(G) = \min\bigl\{m \in \mathbb{Z}_{>0} : \forall g \in G,\; g^m = e\bigr\}$$

> [!THEOREM] Theorem 4: Group Exponent Properties
> Let $G$ be a finite group:
> 1. **Divisibility & $\operatorname{lcm}$ formula:** $(\forall g \in G,\; g^m = e) \iff \exp(G) \mid m$, and:
>    $$\exp(G) = \operatorname{lcm}\bigl\{\operatorname{ord}(g) : g \in G\bigr\} \;\Big|\; \lvert G \rvert$$
> 2. **Isomorphism & direct products:** $G \cong H \implies \exp(G) = \exp(H)$, and:
>    $$\exp(G_1 \times \dots \times G_k) = \operatorname{lcm}\bigl(\exp(G_1), \dots, \exp(G_k)\bigr)$$
> 3. **Attainment in finite abelian groups:** If $G$ is finite abelian, there exists $g \in G$ with $\operatorname{ord}(g) = \exp(G)$.

> [!PROOF] Proof
> 1. **Divisibility & $\operatorname{lcm}$:** Let $\lambda = \exp(G)$. Clearly $\lambda \mid m \implies g^m = (g^\lambda)^k = e$. Conversely, if $\forall g,\; g^m = e$, write $m = q\lambda + r$ ($0 \le r < \lambda$); then $\forall g,\; g^r = g^m (g^\lambda)^{-q} = e$, forcing $r = 0$ by minimality of $\lambda$. Since $g^m = e \iff \operatorname{ord}(g) \mid m$, we get $\forall g,\; g^m = e \iff \operatorname{lcm}\{\operatorname{ord}(g)\} \mid m$, so $\exp(G) = \operatorname{lcm}\{\operatorname{ord}(g) : g \in G\}$. Setting $m = \lvert G \rvert$ yields $\exp(G) \mid \lvert G \rvert$.
> 2. **Isomorphism & direct products:** Group isomorphisms preserve powers (Post 04), giving $\exp(G) = \exp(H)$. In $G = \prod_{i=1}^k G_i$:
>    $$\forall (g_1,\dots,g_k),\; (g_1,\dots,g_k)^m = (e_1,\dots,e_k) \iff \forall i,\; \exp(G_i) \mid m \iff \operatorname{lcm}\bigl(\exp(G_1),\dots,\exp(G_k)\bigr) \mid m$$
>    Taking the least $m > 0$ gives the formula.
> 3. **Attainment in finite abelian groups:** First, **coprime orders multiply**: if $a, b \in G$ have $r = \operatorname{ord}(a)$, $s = \operatorname{ord}(b)$, $\gcd(r, s) = 1$, and $m = \operatorname{ord}(ab)$, then $(ab)^{rs} = (a^r)^s (b^s)^r = e \implies m \mid rs$; conversely $(ab)^m = e \implies a^m = b^{-m} \implies a^{ms} = (b^s)^{-m} = e \implies r \mid ms \implies r \mid m$ (by Bézout's identity), and symmetrically $s \mid m$, forcing $rs \mid m$, so $\operatorname{ord}(ab) = rs$.
>
>    Factor $\exp(G) = \prod_{i=1}^t q_i^{c_i}$. Since $\exp(G) = \operatorname{lcm}\{\operatorname{ord}(x)\}$, each $q_i^{c_i}$ divides $\operatorname{ord}(x_i)$ for some $x_i \in G$. Setting $g_i = x_i^{\operatorname{ord}(x_i)/q_i^{c_i}}$ gives $\operatorname{ord}(g_i) = q_i^{c_i}$ by Theorem 3(4); because these prime powers are pairwise coprime, $g = \prod_{i=1}^t g_i$ satisfies $\operatorname{ord}(g) = \prod_{i=1}^t q_i^{c_i} = \exp(G)$.

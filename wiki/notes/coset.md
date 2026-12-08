---
title: "Coset"
type: note
updated: 2026-12-05
sources: []
---

# Coset

Given a [[subgroup]] $H \le G$ of a [[group]] $(G, \cdot, e)$ and an element $g \in G$, a **coset** of $H$ in $G$ is a translate of $H$ by $g$—partitioning $G$ into disjoint copies of $H$ of equal size.

## Definition

Let $H \le G$ and $g \in G$:

- **Left coset of $H$:** $gH = \{gh : h \in H\}$.
- **Right coset of $H$:** $Hg = \{hg : h \in H\}$.

In additive notation $(G, +, 0)$, these are written $g + H = \{g + h : h \in H\}$ and $H + g = \{h + g : h \in H\}$. When $G$ is an [[abelian-group]], $gH = Hg$ for all $g \in G$; in non-abelian groups, left and right cosets need not coincide.

## Properties & Proofs

### 1. Coset Equality Criterion

For all $a, b \in G$:

$$
aH = bH \iff a^{-1}b \in H \qquad (\text{and } Ha = Hb \iff ba^{-1} \in H)
$$

- **($\Rightarrow$):** Since $e \in H$, $b = be \in bH = aH$, so $b = ah$ for some $h \in H$, giving $a^{-1}b = h \in H$.
- **($\Leftarrow$):** If $a^{-1}b = h_0 \in H$, then $b = a h_0$. For any $h \in H$, $bh = a(h_0 h) \in aH$, so $bH \subseteq aH$. Symmetrically, $b^{-1}a = (a^{-1}b)^{-1} = h_0^{-1} \in H$ gives $aH \subseteq bH$, so $aH = bH$.

### 2. Partition of $G$

Define a relation $\sim$ on $G$ by $a \sim b \iff a^{-1}b \in H$. Using the [[subgroup]] axioms of $H$ and the [[group]] axioms of $G$, $\sim$ is an equivalence relation:

- **Reflexive ($a \sim a$):** $a^{-1}a = e \in H$ (since every subgroup contains the identity $e$).
- **Symmetric ($a \sim b \implies b \sim a$):** If $a^{-1}b \in H$, closure of $H$ under inverses gives $(a^{-1}b)^{-1} \in H$. Using $(xy)^{-1} = y^{-1}x^{-1}$ and $(a^{-1})^{-1} = a$ in $G$:

$$
b^{-1}a = b^{-1}(a^{-1})^{-1} = (a^{-1}b)^{-1} \in H \implies b \sim a
$$

- **Transitive ($a \sim b \;\land\; b \sim c \implies a \sim c$):** If $a^{-1}b \in H$ and $b^{-1}c \in H$, closure of $H$ under multiplication and associativity in $G$ give:

$$
(a^{-1}b)(b^{-1}c) = a^{-1}(bb^{-1})c = a^{-1}ec = a^{-1}c \in H \implies a \sim c
$$

The equivalence class $[a]_\sim$ of $a \in G$ equals the left coset $aH$:

$$
b \in [a]_\sim \iff a^{-1}b \in H \iff \exists h \in H,\; a^{-1}b = h \iff \exists h \in H,\; b = ah \iff b \in aH
$$

Consequently, the distinct left cosets $\{gH : g \in G\}$ **partition** $G$:
- **Coverage:** Every $a \in G$ belongs to $aH$ (since $a = ae \in aH$), so $\bigcup_{g \in G} gH = G$.
- **Disjointness:** If $x \in aH \cap bH$, then $a \sim x$ and $b \sim x$. By symmetry ($x \sim b$) and transitivity, $a \sim b$, i.e., $a^{-1}b \in H$, so $aH = bH$ by Property 1.

(By the same argument using $a \sim_R b \iff ba^{-1} \in H$, the distinct right cosets $\{Hg : g \in G\}$ also partition $G$.)

### 3. Equal Cardinality & Lagrange's Theorem

For every $g \in G$, the left-translation map $\lambda_g : H \to gH$ given by $\lambda_g(h) = gh$ is a bijection:
- **Surjective:** Every element of $gH$ has the form $gh = \lambda_g(h)$ for some $h \in H$.
- **Injective:** $\lambda_g(h_1) = \lambda_g(h_2) \implies gh_1 = gh_2 \implies g^{-1}(gh_1) = g^{-1}(gh_2) \implies h_1 = h_2$.

Hence $\lvert gH \rvert = \lvert H \rvert$ (and symmetrically $h \mapsto hg$ gives $\lvert Hg \rvert = \lvert H \rvert$).

In particular, when $G$ is finite and $[G : H]$ denotes the **index** of $H$ in $G$ (the number of distinct left cosets of $H$), the partition of $G$ into $[G : H]$ disjoint cosets of size $\lvert H \rvert$ gives **Lagrange's theorem**:

$$
\lvert G \rvert = [G : H] \cdot \lvert H \rvert
$$

so $\lvert H \rvert$ always divides $\lvert G \rvert$.

## Examples

- **Residue classes in $(\mathbb{Z}, +, 0)$:** Taking $H = n\mathbb{Z} \le \mathbb{Z}$ ($n \in \mathbb{Z}_{>0}$), the coset $a + n\mathbb{Z} = \{a + kn : k \in \mathbb{Z}\}$ is the residue class $[a]_n$ in [[integers-modulo-n|$\mathbb{Z}/n\mathbb{Z}$]]. The $n$ cosets $0 + n\mathbb{Z}, \dots, (n - 1) + n\mathbb{Z}$ partition $\mathbb{Z}$ ($[\mathbb{Z} : n\mathbb{Z}] = n$).
- **Left vs. right cosets in $S_3$:** For $H = \{e, (1\,2)\} \le S_3$ and $g = (1\,3)$, $(1\,3)(1\,2) = (1\,2\,3)$ while $(1\,2)(1\,3) = (1\,3\,2)$, so $(1\,3)H = \{(1\,3), (1\,2\,3)\} \neq \{(1\,3), (1\,3\,2)\} = H(1\,3)$.

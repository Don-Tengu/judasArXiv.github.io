---
title: "Subgroup"
type: note
updated: 2026-12-05
sources: []
---

# Subgroup

A **subgroup** of a [[group]] $(G, \cdot, e)$ is a subset $H \subseteq G$ that itself forms a [[group]] under the same binary operation $\cdot$, written $H \le G$.

## Definition

Let $(G, \cdot, e)$ be a [[group]] and let $H \subseteq G$. $H$ is a **subgroup** of $G$ ($H \le G$) if:

1. **Identity:** $e \in H$.
2. **Closure:** $\forall a, b \in H,\; a \cdot b \in H$.
3. **Inverses:** $\forall a \in H,\; a^{-1} \in H$.

(Associativity on $H$ is inherited automatically from $G$, and uniqueness of the identity in $G$ forces the identity of $H$ to be $e$: if $e_H \in H$ satisfies $e_H \cdot e_H = e_H$, canceling $e_H$ in $G$ gives $e_H = e$.)

## One-Step Subgroup Test & Proof

A subset $H \subseteq G$ is a subgroup ($H \le G$) **if and only if**

$$
H \neq \emptyset \quad \text{and} \quad \forall a, b \in H,\; a \cdot b^{-1} \in H
$$

- **($\Rightarrow$):** If $H \le G$, then $e \in H$ (so $H \neq \emptyset$). For any $a, b \in H$, inverses and closure give $b^{-1} \in H$ and hence $a \cdot b^{-1} \in H$.
- **($\Leftarrow$):** Assume $H \neq \emptyset$ and $\forall a, b \in H,\; a \cdot b^{-1} \in H$:
  1. **Identity:** Pick any $x \in H$; setting $a = b = x$ gives $e = x \cdot x^{-1} \in H$.
  2. **Inverses:** For any $a \in H$, setting $e, a \in H$ gives $a^{-1} = e \cdot a^{-1} \in H$.
  3. **Closure:** For any $a, b \in H$, we have $b^{-1} \in H$, so $a \cdot b = a \cdot (b^{-1})^{-1} \in H$.

## Examples

- **Multiples of $n$ ($n\mathbb{Z} \le (\mathbb{Z}, +, 0)$):** For any $n \in \mathbb{Z}$, $n\mathbb{Z} = \{kn : k \in \mathbb{Z}\}$ is non-empty ($0 = 0 \cdot n \in n\mathbb{Z}$) and satisfies $k_1 n - k_2 n = (k_1 - k_2)n \in n\mathbb{Z}$.
- **Cyclic subgroup ($\langle g \rangle \le G$):** For any $g \in G$, $\langle g \rangle = \{g^k : k \in \mathbb{Z}\}$ is the smallest subgroup containing $g$ (closed since $g^j (g^k)^{-1} = g^{j - k} \in \langle g \rangle$).
- **Special linear group ($\mathrm{SL}_2(\mathbb{R}) \le \mathrm{GL}_2(\mathbb{R})$):** $2 \times 2$ real matrices with $\det(A) = 1$ form a subgroup of invertible matrices $\mathrm{GL}_2(\mathbb{R})$, since $\det(I_2) = 1$ and $\det(A B^{-1}) = \det(A)\det(B)^{-1} = 1$.
- **Trivial and improper subgroups:** $\{e\} \le G$ and $G \le G$ are always subgroups of $G$.

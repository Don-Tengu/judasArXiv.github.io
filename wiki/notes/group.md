---
title: "Group"
type: note
updated: 2026-12-04
sources: []
---

# Group

A **group** is a [[monoid]] in which every element has a two-sided inverse.

## Definition

A **group** is an [[algebraic-structure]] $(G, \cdot, e)$ consisting of a set $G$, a binary operation $\cdot : G \times G \to G$, and an identity element $e \in G$ satisfying:

1. **Closure:** $\forall a, b \in G,\; a \cdot b \in G$.
2. **Associativity:** $\forall a, b, c \in G,\; (a \cdot b) \cdot c = a \cdot (b \cdot c)$.
3. **Identity:** $\exists e \in G$ such that $\forall a \in G,\; e \cdot a = a \cdot e = a$.
4. **Inverses:** $\forall a \in G,\; \exists a^{-1} \in G$ such that $a \cdot a^{-1} = a^{-1} \cdot a = e$.

From these axioms, the identity $e$ and each inverse $a^{-1}$ are unique, $(a \cdot b)^{-1} = b^{-1} \cdot a^{-1}$, and cancellation holds ($a \cdot b = a \cdot c \implies b = c$).

## Examples

- **Integers under addition $(\mathbb{Z}, +, 0)$:** Associative with identity $0$, and every integer $a$ has the inverse $-a$ ($a + (-a) = 0$).
- **Non-zero real numbers under multiplication $(\mathbb{R} \setminus \{0\}, \cdot, 1)$:** Associative with identity $1$, and every $a \neq 0$ has the inverse $1/a$ ($a \cdot (1/a) = 1$).
- **Clock arithmetic modulo $n$, $(\mathbb{Z}/n\mathbb{Z}, +, 0)$ ([[integers-modulo-n]]):** Addition on $\{0, 1, \dots, n - 1\}$ wrapping around $n$ (e.g., on a $12$-hour clock, $9 + 5 \equiv 2 \pmod{12}$), where the inverse of $a$ is $(n - a) \bmod n$.
- **Invertible $2 \times 2$ real matrices under multiplication:** Matrix multiplication is associative with identity matrix $I_2$, every invertible matrix has an inverse $A^{-1}$, and in general $AB \neq BA$.

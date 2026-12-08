---
title: "Rng"
type: note
updated: 2026-12-05
sources: []
---

# Rng

A **rng** (pronounced "rung", a "ring" without the multiplicative identity *i*) is an [[algebraic-structure]] with addition and multiplication that satisfies all ring axioms except the requirement of a multiplicative identity $1$.

## Definition

A **rng** is a tuple $(R, +, \cdot, 0)$ satisfying:

1. $(R, +, 0)$ is an [[abelian-group]].
2. $(R, \cdot)$ is a [[semigroup]] (multiplication is closed and associative).
3. **Distributivity:** For all $a, b, c \in R$:

$$
a \cdot (b + c) = a \cdot b + a \cdot c \quad \text{and} \quad (a + b) \cdot c = a \cdot c + b \cdot c
$$

## Basic Properties & Proofs

- **Multiplication by zero ($0 \cdot a = a \cdot 0 = 0$):** Using distributivity and $0 + 0 = 0$:

$$
0 \cdot a = (0 + 0) \cdot a = 0 \cdot a + 0 \cdot a \implies 0 \cdot a = 0
$$

(canceling $0 \cdot a$ in the additive [[group]] $(R, +, 0)$); symmetrically $a \cdot 0 = 0$.

- **Sign rule ($(-a) \cdot b = -(a \cdot b) = a \cdot (-b)$):**

$$
a \cdot b + (-a) \cdot b = \bigl(a + (-a)\bigr) \cdot b = 0 \cdot b = 0 \implies (-a) \cdot b = -(a \cdot b)
$$

and symmetrically $a \cdot (-b) = -(a \cdot b)$.

## Examples

- **Even integers $(2\mathbb{Z}, +, \cdot, 0)$:** Closed under addition and multiplication, associative, and distributive, with no multiplicative identity because $1 \notin 2\mathbb{Z}$.
- **Multiples of $n$, $(n\mathbb{Z}, +, \cdot, 0)$ ($n \ge 2$):** Closed under both operations and distributive, lacking $1$.
- **Strictly upper-triangular $2 \times 2$ real matrices:** Matrices of the form $\bigl(\begin{smallmatrix} 0 & x \\ 0 & 0 \end{smallmatrix}\bigr)$ ($x \in \mathbb{R}$) form a rng (in fact $AB = 0$ for all elements), with no identity matrix.

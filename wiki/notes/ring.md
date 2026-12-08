---
title: "Ring"
type: note
updated: 2026-12-05
sources: []
---

# Ring

A **ring** (specifically a **unital ring**, or ring with identity) is a [[rng]] equipped with a multiplicative identity $1$.

## Definition

An [[algebraic-structure]] $(R, +, \cdot, 0, 1)$ is a **ring** if:

1. $(R, +, 0)$ is an [[abelian-group]].
2. $(R, \cdot, 1)$ is a [[monoid]] (multiplication is associative with $1 \cdot a = a \cdot 1 = a$ for all $a \in R$).
3. **Distributivity:** For all $a, b, c \in R$:

$$
a \cdot (b + c) = a \cdot b + a \cdot c \quad \text{and} \quad (a + b) \cdot c = a \cdot c + b \cdot c
$$

Because every ring is in particular a [[rng]], $0 \cdot a = a \cdot 0 = 0$ and $(-a) \cdot b = -(a \cdot b) = a \cdot (-b)$ hold for all $a, b \in R$. If $1 = 0$, then every $a \in R$ satisfies $a = 1 \cdot a = 0 \cdot a = 0$, yielding the one-element **zero ring** $\{0\}$.

## Examples

- **Integers $(\mathbb{Z}, +, \cdot, 0, 1)$:** Addition forms an [[abelian-group]] with identity $0$, multiplication forms a [[monoid]] with identity $1$, and multiplication distributes over addition.
- **[[integers-modulo-n|Integers modulo]] $n$, $(\mathbb{Z}/n\mathbb{Z}, +, \cdot, 0, 1)$:** Finite ring under modular addition and multiplication ([[modulo-operation]]).
- **$2 \times 2$ real matrices $(M_2(\mathbb{R}), +, \cdot, 0, I_2)$:** A **non-commutative** ring under matrix addition and multiplication ($AB \neq BA$ in general), with identity matrix $I_2$.

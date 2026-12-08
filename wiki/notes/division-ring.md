---
title: "Division Ring (Skew Field)"
type: note
updated: 2026-12-05
sources: []
---

# Division Ring (Skew Field)

A **division ring** (also called a **skew field**) is a non-zero [[ring]] in which every non-zero element has a multiplicative inverse, without requiring multiplication to be commutative.

## Definition

A [[ring]] $(D, +, \cdot, 0, 1)$ is a **division ring** if:

1. **Non-triviality:** $1 \neq 0$.
2. **Multiplicative inverses:** Every non-zero element has a two-sided inverse, i.e., $(D \setminus \{0\}, \cdot, 1)$ forms a [[group]]:

$$
\forall a \in D \setminus \{0\},\; \exists a^{-1} \in D \quad \text{such that} \quad a \cdot a^{-1} = a^{-1} \cdot a = 1
$$

## No Zero Divisors (Proof)

Every division ring has no zero divisors: if $a \cdot b = 0$ and $a \neq 0$, multiplying on the left by $a^{-1}$ gives

$$
b = 1 \cdot b = (a^{-1} \cdot a) \cdot b = a^{-1} \cdot (a \cdot b) = a^{-1} \cdot 0 = 0
$$

## Examples

- **Real quaternions $(\mathbb{H}, +, \cdot, 0, 1)$:** Numbers $q = a + bi + cj + dk$ ($a, b, c, d \in \mathbb{R}$) with $i^2 = j^2 = k^2 = ijk = -1$ ($ij = k$, $ji = -k$). Multiplication is **non-commutative**, and every $q \neq 0$ has inverse $q^{-1} = \frac{a - bi - cj - dk}{a^2 + b^2 + c^2 + d^2}$.
- **Rational and real numbers $(\mathbb{Q}, +, \cdot, 0, 1)$ and $(\mathbb{R}, +, \cdot, 0, 1)$:** Commutative division rings where each $a \neq 0$ has inverse $1/a$.

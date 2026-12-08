---
title: "Field"
type: note
updated: 2026-12-05
sources: []
---

# Field

A **field** is a non-zero [[commutative-ring]] in which every non-zero element has a multiplicative inverse—equivalently, a commutative [[division-ring]].

## Definition

An [[algebraic-structure]] $(F, +, \cdot, 0, 1)$ is a **field** if:

1. $(F, +, 0)$ is an [[abelian-group]].
2. $(F \setminus \{0\}, \cdot, 1)$ is an [[abelian-group]] (in particular, $1 \neq 0$, multiplication is associative and commutative, and $\forall a \in F \setminus \{0\},\; \exists a^{-1} \in F$ with $a \cdot a^{-1} = 1$).
3. **Distributivity:** $\forall a, b, c \in F,\; a \cdot (b + c) = a \cdot b + a \cdot c$.

## Every Field is an Integral Domain (Proof)

Because $1 \neq 0$ and multiplication is commutative, $F$ is a non-zero [[commutative-ring]]. If $a \cdot b = 0$ with $a \neq 0$, multiplying by $a^{-1}$ gives:

$$
b = 1 \cdot b = (a^{-1} \cdot a) \cdot b = a^{-1} \cdot (a \cdot b) = a^{-1} \cdot 0 = 0
$$

Thus $F$ has no zero divisors and is an [[integral-domain]].

## Examples

- **Rational numbers $(\mathbb{Q}, +, \cdot, 0, 1)$ and real numbers $(\mathbb{R}, +, \cdot, 0, 1)$:** Every $a \neq 0$ has multiplicative inverse $1/a$.
- **Complex numbers $(\mathbb{C}, +, \cdot, 0, 1)$:** Every $a + bi \neq 0$ has inverse $\frac{a - bi}{a^2 + b^2}$.
- **[[integers-modulo-n|Integers modulo]] prime $p$, $(\mathbb{Z}/p\mathbb{Z}, +, \cdot, 0, 1)$:** When $p$ is prime, every $a \not\equiv 0 \pmod{p}$ satisfies $\gcd(a, p) = 1$, so it has a [[modular-multiplicative-inverse]] modulo $p$.
- **Non-examples:** $(\mathbb{Z}, +, \cdot, 0, 1)$ is not a field ($2$ has no integer inverse), and $(\mathbb{Z}/4\mathbb{Z}, +, \cdot, 0, 1)$ is not a field ($2$ has no inverse modulo $4$).

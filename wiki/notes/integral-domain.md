---
title: "Integral Domain"
type: note
updated: 2026-12-05
sources: []
---

# Integral Domain

An **integral domain** is a non-zero [[commutative-ring]] with **no zero divisors**: a product equals $0$ only when at least one factor is $0$.

## Definition

A [[commutative-ring]] $(R, +, \cdot, 0, 1)$ is an **integral domain** if:

1. **Non-triviality:** $1 \neq 0$ (i.e., $R$ is not the zero ring $\{0\}$).
2. **No zero divisors:** For all $a, b \in R$:

$$
a \cdot b = 0 \implies a = 0 \;\text{ or }\; b = 0
$$

## Cancellation Law & Proof

A non-zero [[commutative-ring]] is an integral domain **if and only if** every non-zero element satisfies multiplicative cancellation ($c \neq 0 \;\land\; c \cdot a = c \cdot b \implies a = b$):

- **($\Rightarrow$):** Suppose $c \neq 0$ and $c \cdot a = c \cdot b$. Subtracting gives $c \cdot (a - b) = 0$. Since $R$ has no zero divisors and $c \neq 0$, we must have $a - b = 0$, i.e., $a = b$.
- **($\Leftarrow$):** Suppose $a \cdot b = 0$ with $a \neq 0$. Then $a \cdot b = a \cdot 0$; canceling $a$ yields $b = 0$.

## Examples

- **Integers $(\mathbb{Z}, +, \cdot, 0, 1)$:** If $ab = 0$, then $a = 0$ or $b = 0$.
- **Rational and real numbers $(\mathbb{Q}, +, \cdot, 0, 1)$ and $(\mathbb{R}, +, \cdot, 0, 1)$:** Both have no zero divisors.
- **[[integers-modulo-n|Integers modulo]] prime $p$, $(\mathbb{Z}/p\mathbb{Z}, +, \cdot, 0, 1)$:** If $ab \equiv 0 \pmod{p}$ with $p$ prime, then $p \mid ab \implies p \mid a$ or $p \mid b$.
- **Non-example $(\mathbb{Z}/6\mathbb{Z}, +, \cdot, 0, 1)$:** Not an integral domain because $2 \cdot 3 \equiv 0 \pmod{6}$ while $2 \not\equiv 0$ and $3 \not\equiv 0$.

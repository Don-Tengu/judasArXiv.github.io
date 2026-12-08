---
title: "Bézout's Identity"
type: note
updated: 2026-12-05
sources: []
---

# Bézout's Identity

**Bézout's Identity** (also called **Bézout's lemma**) states that the greatest common divisor of two integers is an integer linear combination of those two integers.

## Statement

For integers $a, b$ not both zero, there exist integers $x, y$ (**Bézout coefficients**) such that

$$
ax + by = \gcd(a, b)
$$

Moreover, $\gcd(a, b)$ is the smallest positive integer of the form $ax + by$ ($x, y \in \mathbb{Z}$), and $\gcd(a, b) = 1 \iff \exists x, y \in \mathbb{Z},\; ax + by = 1$.

## Proof

Let $S = \{ax + by \mid x, y \in \mathbb{Z},\; ax + by > 0\}$. Since $a^2 + b^2 \in S$, $S \neq \emptyset$. By the Well-Ordering Principle, let $d = \min S = ax_0 + by_0 > 0$.

### Divisibility ($d \mid a,\; d \mid b$)

Divide $a = qd + r$ ($0 \le r < d$):

$$
r = a - q(ax_0 + by_0) = a(1 - qx_0) + b(-qy_0)
$$

If $r > 0$, then $r \in S$ with $r < d$, contradicting $d = \min S$. Thus $r = 0 \implies d \mid a$; symmetrically $d \mid b$.

### Maximality ($d = \gcd(a, b)$)

Let $c$ be any common divisor of $a$ and $b$. Since $c$ divides any integer linear combination of $a$ and $b$, and $d > 0$:

$$
c \mid a \;\land\; c \mid b \implies c \mid (ax_0 + by_0) = d \implies c \le d
$$

Because $d$ is itself a common divisor ($d \mid a$ and $d \mid b$) and every common divisor $c$ satisfies $c \le d$, we conclude $d = \gcd(a, b)$.

### All Solutions

Every integer solution $(x, y)$ to $ax + by = d$ has the form $(x_0 + k\frac{b}{d},\; y_0 - k\frac{a}{d})$ for some $k \in \mathbb{Z}$:

- **Sufficiency:** Substituting into $ax + by$ gives:

$$
a\left(x_0 + k\frac{b}{d}\right) + b\left(y_0 - k\frac{a}{d}\right) = ax_0 + by_0 = d
$$

- **Necessity:** Suppose $(x, y) \in \mathbb{Z}^2$ satisfies $ax + by = d$. Since $ax_0 + by_0 = d$, subtracting the two equations gives $a(x - x_0) = -b(y - y_0)$. Setting $a' = \frac{a}{d}$ and $b' = \frac{b}{d}$ and dividing by $d$ yields $a'(x - x_0) = -b'(y - y_0)$. Because $d = \gcd(a, b)$, we have $\gcd(a', b') = 1$, so by the existence result just proved there exist $u, v \in \mathbb{Z}$ with $a'u + b'v = 1$. Multiplying by $(x - x_0)$, substituting $a'(x - x_0) = -b'(y - y_0)$, and factoring out $b'$ yields:

$$
\begin{aligned}
x - x_0 &= a'(x - x_0)u + b'(x - x_0)v \\
        &= -b'(y - y_0)u + b'(x - x_0)v \\
        &= b'\bigl(v(x - x_0) - u(y - y_0)\bigr)
\end{aligned}
$$

Thus $x = x_0 + k\frac{b}{d}$ for some $k \in \mathbb{Z}$. When $b \neq 0$, substituting back into $a'(x - x_0) = -b'(y - y_0)$ and canceling $b'$ gives $y = y_0 - k\frac{a}{d}$ (and when $b = 0$, $a' = \pm 1$ and $x = x_0$, while any $y \in \mathbb{Z}$ can be written as $y_0 - k a'$).

## Examples

- **Non-coprime ($a = 12, b = 8$):** $\gcd(12, 8) = 4$, and $12 \cdot 1 + 8 \cdot (-1) = 4$ (or $12 \cdot (-1) + 8 \cdot 2 = 4$).
- **Coprime ($a = 7, b = 5$):** $\gcd(7, 5) = 1$, and $7 \cdot (-2) + 5 \cdot 3 = 1$.

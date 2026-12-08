---
title: "The Euclidean Algorithm & Bézout's Identity"
subtitle: "Computing greatest common divisors in logarithmic steps without factoring, and proving integer linear combinations"
slug: "euclidean-algorithm-and-bezout"
lang: "en"
date: "2026-12-08"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 02"
order: 2
summary: "Proves the correctness, termination, and O(log min(|a|, |b|)) step bound of the Euclidean algorithm, followed by a complete Well-Ordering proof of Bézout's identity and its full solution set."
sources:
  - wiki/notes/euclidean-algorithm.md
  - wiki/notes/bezouts-identity.md
---

# The Euclidean Algorithm & Bézout's Identity

At the end of our previous post on modular arithmetic, we hit a natural barrier: when can you safely cancel a factor modulo $n$? That question turns on whether two integers share a nontrivial **common divisor**.

Finding the **greatest common divisor** $\gcd(a, b)$ by prime factorization is hopeless for cryptographic-size numbers—indeed, integer factorization is itself a hardness assumption. The **Euclidean algorithm** bypasses factoring altogether and computes $\gcd(a, b)$ in logarithmic time.

---

## 1. The Euclidean Algorithm

Given integers $a, b$ ($b \neq 0$), repeatedly replace the pair using the **modulo operation**:

$$
(a, b) \longleftarrow (b,\; a \bmod b)
$$

until the remainder reaches $0$; the last nonzero remainder is $\gcd(a, b)$ (base case: $\gcd(a, 0) = \lvert a \rvert$).

> [!THEOREM] Theorem 1: Euclidean Recurrence ($\gcd(a, b) = \gcd(b, a \bmod b)$)
> For any integers $a, b$ ($b \neq 0$), write $a = qb + r$ with $0 \le r < \lvert b \rvert$. Then:
>
> $$
> \gcd(a, b) = \gcd(b, r)
> $$

> [!PROOF] Correctness & Termination
> We show that $(a, b)$ and $(b, r)$ share the exact same set of common divisors:
>
> $$
> \begin{aligned}
> d \mid a \;\land\; d \mid b &\implies d \mid (a - qb) = r &&\implies d \mid \gcd(b, r) \\
> d \mid b \;\land\; d \mid r &\implies d \mid (qb + r) = a &&\implies d \mid \gcd(a, b)
> \end{aligned}
> $$
>
> Because both pairs share identical common divisors, their greatest common divisors must match: $\gcd(a, b) = \gcd(b, r)$.
>
> For **termination**, the remainders form a strictly decreasing sequence of non-negative integers:
>
> $$
> \lvert b \rvert = r_1 > r_2 > \dots \ge 0
> $$
>
> Such a sequence can have only finitely many terms, forcing $r_k = 0$ in finitely many steps with $\gcd(r_{k-1}, 0) = r_{k-1}$.

---

## 2. Step Bound: $O\bigl(\log \min(\lvert a \rvert, \lvert b \rvert)\bigr)$

Even on $2048$-bit integers, Euclid's algorithm finishes in a tiny number of divisions because remainders shrink by more than half every two steps.

> [!THEOREM] Theorem 2: Logarithmic Step Bound
> The Euclidean algorithm terminates in at most $O\bigl(\log \min(\lvert a \rvert, \lvert b \rvert)\bigr)$ division steps.

> [!PROOF] Proof of Step Bound
> - **Trivial cases:** If $b = 0$, the algorithm finishes in $0$ steps; if $a = 0$ or $\lvert a \rvert = \lvert b \rvert$, the first division leaves remainder $0$ and finishes in $1$ step.
> - **Initial swap ($0 < \lvert a \rvert < \lvert b \rvert$):** The first step computes $\lvert a \rvert = 0 \cdot \lvert b \rvert + \lvert a \rvert$, swapping the pair to $(\lvert b \rvert, \lvert a \rvert)$ in $1$ step.
>
> Thus, after at most $1$ swap step, we may assume $\lvert a \rvert > \lvert b \rvert > 0$ and set $r_0 = \lvert a \rvert > r_1 = \lvert b \rvert = \min(\lvert a \rvert, \lvert b \rvert) > 0$. For every subsequent step $r_i = q_{i+1} r_{i+1} + r_{i+2}$ ($0 \le r_{i+2} < r_{i+1}$), we show $r_{i+2} < \frac{1}{2} r_i$:
>
> - **When $r_{i+1} \le \frac{1}{2} r_i$:** Because $r_{i+2} < r_{i+1}$, we immediately get:
>   $$
>   r_{i+2} < r_{i+1} \le \frac{1}{2} r_i
>   $$
> - **When $r_{i+1} > \frac{1}{2} r_i$:** Since $r_{i+1} < r_i < 2r_{i+1}$, the divisor fits into $r_i$ exactly once, forcing $q_{i+1} = 1$:
>   $$
>   r_{i+2} = r_i - r_{i+1} < r_i - \frac{1}{2} r_i = \frac{1}{2} r_i
>   $$
>
> Iterating $r_{i+2} < \frac{1}{2} r_i$ for every integer $k \ge 1$ prior to termination yields:
>
> $$
> r_{2k+1} < \frac{r_1}{2^k} = \frac{\min(\lvert a \rvert, \lvert b \rvert)}{2^k}
> $$
>
> Setting $k = \lfloor \log_2 \min(\lvert a \rvert, \lvert b \rvert) \rfloor + 1 \ge 1$ ensures $2^k > \min(\lvert a \rvert, \lvert b \rvert)$, forcing the non-negative integer $r_{2k+1} < 1$, i.e., $r_{2k+1} = 0$. Including any initial swap, the algorithm takes at most $2k + 1 = O\bigl(\log \min(\lvert a \rvert, \lvert b \rvert)\bigr)$ steps.

**Example:** Compute $\gcd(48, 18)$:
1. $48 = 2 \cdot 18 + 12 \implies \gcd(48, 18) = \gcd(18, 12)$
2. $18 = 1 \cdot 12 + 6 \implies \gcd(18, 12) = \gcd(12, 6)$
3. $12 = 2 \cdot 6 + 0 \implies \gcd(12, 6) = \gcd(6, 0) = 6$

---

## 3. Bézout's Identity

Beyond computing $d = \gcd(a, b)$, **Bézout's identity** expresses $\gcd(a, b)$ as an integer linear combination—turning divisibility into a linear Diophantine equation.

> [!THEOREM] Theorem 3: Bézout's Identity
> For integers $a, b$ not both zero, there exist integers $x, y$ (**Bézout coefficients**) satisfying:
>
> $$
> ax + by = \gcd(a, b)
> $$
>
> In particular, $\gcd(a, b) = 1 \iff \exists x, y \in \mathbb{Z},\; ax + by = 1$, and every integer solution to $ax + by = d$ has the form $(x_0 + k\frac{b}{d},\; y_0 - k\frac{a}{d})$ for $k \in \mathbb{Z}$.

> [!PROOF] Existence, Maximality & All Solutions
> **1. Existence and divisibility ($d \mid a,\; d \mid b$):**
> Let $S = \{ax + by \mid x, y \in \mathbb{Z},\; ax + by > 0\}$. Since $a^2 + b^2 \in S$, $S \neq \emptyset$. By the Well-Ordering Principle, let $d = \min S = ax_0 + by_0 > 0$.
>
> Divide $a = qd + r$ ($0 \le r < d$). Then:
>
> $$
> r = a - q(ax_0 + by_0) = a(1 - qx_0) + b(-qy_0)
> $$
>
> If $r > 0$, then $r \in S$ with $r < d$, contradicting $d = \min S$. Hence $r = 0 \implies d \mid a$; symmetrically $d \mid b$.
>
> **2. Maximality ($d = \gcd(a, b)$):**
> Let $c$ be any common divisor of $a$ and $b$. Since $c$ divides any integer linear combination of $a$ and $b$, and $d > 0$:
>
> $$
> c \mid a \;\land\; c \mid b \implies c \mid (ax_0 + by_0) = d \implies c \le d
> $$
>
> Because $d$ is itself a common divisor and bounds every common divisor $c$ from above, $d = \gcd(a, b)$.
>
> **3. All solutions:**
> - **Sufficiency:** Direct substitution gives $a(x_0 + k\frac{b}{d}) + b(y_0 - k\frac{a}{d}) = ax_0 + by_0 = d$.
> - **Necessity:** Suppose $(x, y) \in \mathbb{Z}^2$ satisfies $ax + by = d$. Subtracting $ax_0 + by_0 = d$ yields $a(x - x_0) = -b(y - y_0)$. Setting $a' = \frac{a}{d}$ and $b' = \frac{b}{d}$ and dividing by $d$ gives $a'(x - x_0) = -b'(y - y_0)$. Since $\gcd(a', b') = 1$, existence gives $u, v \in \mathbb{Z}$ with $a'u + b'v = 1$. Multiplying by $(x - x_0)$ and substituting $a'(x - x_0) = -b'(y - y_0)$ yields:
>   $$
>   \begin{aligned}
>   x - x_0 &= a'(x - x_0)u + b'(x - x_0)v \\
>           &= -b'(y - y_0)u + b'(x - x_0)v \\
>           &= b'\bigl(v(x - x_0) - u(y - y_0)\bigr)
>   \end{aligned}
>   $$
>   Thus $x = x_0 + k\frac{b}{d}$ for some $k \in \mathbb{Z}$. When $b \neq 0$, substituting back into $a'(x - x_0) = -b'(y - y_0)$ and canceling $b'$ gives $y = y_0 - k\frac{a}{d}$ (and when $b = 0$, $a' = \pm 1$ and $x = x_0$, while any $y \in \mathbb{Z}$ has the form $y_0 - ka'$).

**Examples:**
- For $a = 12, b = 8$: $\gcd(12, 8) = 4$, and $12(1) + 8(-1) = 4$.
- For $a = 7, b = 5$: $\gcd(7, 5) = 1$, and $7(-2) + 5(3) = 1$.

Bézout's identity proves that coefficients $(x, y)$ exist, but not yet how to compute them efficiently. Next, we extend Euclid's algorithm to produce $(x, y)$ on the fly—unlocking the **modular multiplicative inverse**.

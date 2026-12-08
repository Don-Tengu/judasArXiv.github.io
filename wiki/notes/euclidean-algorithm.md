---
title: "Euclidean Algorithm"
type: note
updated: 2026-12-05
sources: []
---

# Euclidean Algorithm

The **Euclidean Algorithm** computes the greatest common divisor $\gcd(a, b)$ of two integers without factoring them.

## Algorithm

Given integers $a, b$ ($b \neq 0$), repeatedly replace $(a, b) \leftarrow (b, a \bmod b)$ (using the [[modulo-operation]]) via

$$
\gcd(a, b) = \gcd(b, a \bmod b)
$$

until the remainder reaches $0$; the last nonzero remainder is $\gcd(a, b)$ (base case: $\gcd(a, 0) = \lvert a \rvert$).

## Proof of Correctness & Termination

- **Correctness ($\gcd(a, b) = \gcd(b, r)$):** Write $a = qb + r$ with $0 \le r < \lvert b \rvert$.

$$
\begin{aligned}
d \mid a \;\land\; d \mid b &\implies d \mid (a - qb) = r &&\implies d \mid \gcd(b, r) \\
d \mid b \;\land\; d \mid r &\implies d \mid (qb + r) = a &&\implies d \mid \gcd(a, b)
\end{aligned}
$$

Thus $(a, b)$ and $(b, r)$ share the exact same common divisors, so $\gcd(a, b) = \gcd(b, r)$.

- **Termination:** Remainders satisfy $\lvert b \rvert = r_1 > r_2 > \dots \ge 0$, reaching $r_k = 0$ in finitely many steps with $\gcd(r_{k-1}, 0) = r_{k-1}$.
### Step Bound: $O(\log \min(\lvert a \rvert, \lvert b \rvert))$

- **Trivial cases:** If $b = 0$, the algorithm finishes immediately in $0$ steps; if $a = 0$ or $\lvert a \rvert = \lvert b \rvert$, the first division leaves remainder $0$ and finishes in $1$ step.
- **Swapping if $0 < \lvert a \rvert < \lvert b \rvert$:** The first division computes $\lvert a \rvert = 0 \cdot \lvert b \rvert + \lvert a \rvert$, swapping the pair to $(\lvert b \rvert, \lvert a \rvert)$ in $1$ step.

Thus, after at most $1$ initial swap step, we may assume $\lvert a \rvert > \lvert b \rvert > 0$, setting $r_0 = \lvert a \rvert > r_1 = \lvert b \rvert = \min(\lvert a \rvert, \lvert b \rvert) > 0$. Thereafter, every division step $r_i = q_{i+1} r_{i+1} + r_{i+2}$, where $0 \le r_{i+2} < r_{i+1}$, has $r_i > r_{i+1} > 0$, which guarantees $r_{i+2} < \frac{1}{2} r_i$ in both possible cases:

- **When $r_{i+1} \le \frac{1}{2} r_i$:** Because the remainder $r_{i+2}$ is strictly smaller than the divisor $r_{i+1}$, it is less than half of $r_i$:

$$
r_{i+2} < r_{i+1} \le \frac{1}{2} r_i
$$

- **When $r_{i+1} > \frac{1}{2} r_i$:** Since $r_{i+1} < r_i < 2 r_{i+1}$, the divisor $r_{i+1}$ fits into $r_i$ exactly once, forcing the quotient $q_{i+1} = 1$. Subtracting then leaves a remainder smaller than half of $r_i$:

$$
q_{i+1} = 1 \implies r_{i+2} = r_i - r_{i+1} < r_i - \frac{1}{2} r_i = \frac{1}{2} r_i
$$

Applying $r_{i+2} < \frac{1}{2} r_i$ repeatedly starting from $r_1 = \min(\lvert a \rvert, \lvert b \rvert)$ shrinks the remainder by more than half every two steps (for every integer $k \ge 1$ while the algorithm has not yet terminated):

$$
r_3 < \frac{1}{2} r_1, \qquad r_5 < \frac{1}{4} r_1, \qquad \dots, \qquad r_{2k+1} < \frac{r_1}{2^k} = \frac{\min(\lvert a \rvert, \lvert b \rvert)}{2^k} \quad (k \ge 1)
$$

Because $\min(\lvert a \rvert, \lvert b \rvert) \ge 1$, setting $k = \lfloor \log_2 \min(\lvert a \rvert, \lvert b \rvert) \rfloor + 1 \ge 1$ gives $2^k > \min(\lvert a \rvert, \lvert b \rvert)$. If the algorithm has not already terminated at an earlier step, this forces $r_{2k+1} < 1$; since $r_{2k+1}$ is a non-negative integer, $r_{2k+1} = 0$, meaning the algorithm terminates in $O(\log \min(\lvert a \rvert, \lvert b \rvert))$ steps (at most $2k + 1$ steps total including any initial swap).

## Example

Compute $\gcd(48, 18)$:

1. $48 = 2 \cdot 18 + 12 \implies \gcd(48, 18) = \gcd(18, 12)$
2. $18 = 1 \cdot 12 + 6 \implies \gcd(18, 12) = \gcd(12, 6)$
3. $12 = 2 \cdot 6 + 0 \implies \gcd(12, 6) = \gcd(6, 0) = 6$

---
title: "Extended Euclidean Algorithm"
type: note
updated: 2026-12-05
sources: []
---

# Extended Euclidean Algorithm

The **Extended Euclidean Algorithm** extends the [[euclidean-algorithm]] to compute both $\gcd(a, b)$ and integers $x, y$ satisfying [[bezouts-identity]]:

$$
ax + by = \gcd(a, b)
$$

## Algorithm

Instead of substituting backward after computing $\gcd(a, b)$, the algorithm maintains the invariant $r_i = a x_i + b y_i$ at every step of the [[euclidean-algorithm]] (assuming $a, b \ge 0$, not both zero):

- **Initialize:** Set $(r_0, x_0, y_0) = (a, 1, 0)$ (since $a = 1 \cdot a + 0 \cdot b$) and $(r_1, x_1, y_1) = (b, 0, 1)$ (since $b = 0 \cdot a + 1 \cdot b$).
- **Iterate ($i = 1, 2, \dots$ while $r_i \neq 0$):** Divide $r_{i-1}$ by $r_i$ to obtain quotient $q_i = \lfloor r_{i-1} / r_i \rfloor$ and remainder $r_{i+1} = r_{i-1} - q_i r_i$, then apply the same linear update to $(x_i, y_i)$:

$$
x_{i+1} = x_{i-1} - q_i x_i, \qquad y_{i+1} = y_{i-1} - q_i y_i
$$

- **Terminate:** When $r_k = 0$, stop and output $\gcd(a, b) = r_{k-1}$ together with Bézout coefficients $(x, y) = (x_{k-1}, y_{k-1})$.

## Proof & Derivation

### Loop Invariant ($a x_i + b y_i = r_i$)

We prove by two-step induction on $i \ge 0$ that $a x_i + b y_i = r_i$ holds at every step:

- **Base cases ($i = 0$ and $i = 1$):** By initialization $(x_0, y_0) = (1, 0)$ and $(x_1, y_1) = (0, 1)$, so:

$$
a x_0 + b y_0 = a(1) + b(0) = a = r_0, \qquad a x_1 + b y_1 = a(0) + b(1) = b = r_1
$$

- **Inductive step:** Assume the invariant holds at both $i - 1$ and $i$, i.e., $a x_{i-1} + b y_{i-1} = r_{i-1}$ and $a x_i + b y_i = r_i$. Substituting both into $r_{i+1} = r_{i-1} - q_i r_i$ and grouping terms in $a$ and $b$ yields:

$$
\begin{aligned}
r_{i+1} &= r_{i-1} - q_i r_i \\
        &= (a x_{i-1} + b y_{i-1}) - q_i(a x_i + b y_i) \\
        &= a(x_{i-1} - q_i x_i) + b(y_{i-1} - q_i y_i) \\
        &= a x_{i+1} + b y_{i+1}
\end{aligned}
$$

Thus $a x_i + b y_i = r_i$ holds for every $i$ until termination.

### Correctness

By the [[euclidean-algorithm]], the remainder sequence is strictly decreasing and must terminate in finitely many steps at some $r_k = 0$ ($k \ge 1$), with the last nonzero remainder equal to $r_{k-1} = \gcd(a, b)$ (for $a, b \ge 0$). Evaluating the invariant at $i = k - 1$ gives:

$$
a x_{k-1} + b y_{k-1} = r_{k-1} = \gcd(a, b)
$$

which directly produces Bézout coefficients $(x, y) = (x_{k-1}, y_{k-1})$ satisfying [[bezouts-identity]].

## Example

Compute $\gcd(11, 3)$ and Bézout coefficients $(x, y)$ satisfying $11x + 3y = \gcd(11, 3)$ by tracking $(r_i, x_i, y_i)$ with $11 x_i + 3 y_i = r_i$:

| $i$ | Quotient $q_i$ | Remainder $r_i$ | $x_i$ | $y_i$ | Check ($11x_i + 3y_i = r_i$) |
| :---: | :---: | :---: | :---: | :---: | :--- |
| $0$ | — | $11$ | $1$ | $0$ | $11(1) + 3(0) = 11$ |
| $1$ | — | $3$ | $0$ | $1$ | $11(0) + 3(1) = 3$ |
| $2$ | $q_1 = \lfloor 11/3 \rfloor = 3$ | $11 - 3 \cdot 3 = 2$ | $1 - 3(0) = 1$ | $0 - 3(1) = -3$ | $11(1) + 3(-3) = 2$ |
| $3$ | $q_2 = \lfloor 3/2 \rfloor = 1$ | $3 - 1 \cdot 2 = 1$ | $0 - 1(1) = -1$ | $1 - 1(-3) = 4$ | $11(-1) + 3(4) = 1$ |
| $4$ | $q_3 = \lfloor 2/1 \rfloor = 2$ | $2 - 2 \cdot 1 = 0$ | — | — | Stop ($r_4 = 0$) |

Taking row $i = 3$ gives $\gcd(11, 3) = 1$ and $(x, y) = (-1, 4)$, since $11(-1) + 3(4) = 1$.

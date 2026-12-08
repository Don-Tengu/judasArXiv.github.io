---
title: "The Extended Euclidean Algorithm & Modular Inverses"
subtitle: "Tracking Bézout coefficients via a loop invariant to characterize exactly when modular division is possible"
slug: "extended-euclidean-and-inverse"
lang: "en"
date: "2026-12-08"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 03"
order: 3
summary: "Proves the loop invariant of the Extended Euclidean Algorithm by two-step induction, then establishes existence, computation, and uniqueness of the modular multiplicative inverse."
sources:
  - wiki/notes/extended-euclidean-algorithm.md
  - wiki/notes/modular-multiplicative-inverse.md
---

# The Extended Euclidean Algorithm & Modular Inverses

In the previous post, **Bézout's identity** guaranteed that integers $x, y$ exist with $ax + by = \gcd(a, b)$, but its Well-Ordering proof was non-constructive.

Here we turn that existence theorem into a constructive algorithm—and use it to settle the question left open in Post 01: **exactly when does an integer have a multiplicative inverse modulo $m$ so that cancellation is valid?**

---

## 1. The Extended Euclidean Algorithm

Instead of computing $\gcd(a, b)$ first and substituting backward, the **Extended Euclidean Algorithm** maintains the **loop invariant** $r_i = a x_i + b y_i$ at every step (for $a, b \ge 0$, not both zero):

1. **Initialize:** $(r_0, x_0, y_0) = (a, 1, 0)$ and $(r_1, x_1, y_1) = (b, 0, 1)$.
2. **Iterate ($i = 1, 2, \dots$ while $r_i \neq 0$):** Compute $q_i = \lfloor r_{i-1} / r_i \rfloor$ and $r_{i+1} = r_{i-1} - q_i r_i$, then apply the identical linear update to $(x_i, y_i)$:
   $$x_{i+1} = x_{i-1} - q_i x_i, \qquad y_{i+1} = y_{i-1} - q_i y_i$$
3. **Terminate:** Stop when $r_k = 0$ and output $\gcd(a, b) = r_{k-1}$ with Bézout coefficients $(x, y) = (x_{k-1}, y_{k-1})$.

> [!THEOREM] Theorem 1: Correctness of the Extended Euclidean Algorithm
> The algorithm terminates in finitely many steps and outputs $(x_{k-1}, y_{k-1})$ satisfying $a x_{k-1} + b y_{k-1} = \gcd(a, b)$.

> [!PROOF] Loop Invariant & Correctness
> We prove $a x_i + b y_i = r_i$ for all $i \ge 0$ by two-step induction:
>
> - **Base cases ($i = 0, 1$):**
>   $$a x_0 + b y_0 = a(1) + b(0) = a = r_0, \qquad a x_1 + b y_1 = a(0) + b(1) = b = r_1$$
> - **Inductive step:** Assuming $a x_{i-1} + b y_{i-1} = r_{i-1}$ and $a x_i + b y_i = r_i$, substitute both into $r_{i+1} = r_{i-1} - q_i r_i$:
>   $$
>   \begin{aligned}
>   r_{i+1} &= r_{i-1} - q_i r_i \\
>           &= (a x_{i-1} + b y_{i-1}) - q_i(a x_i + b y_i) \\
>           &= a(x_{i-1} - q_i x_i) + b(y_{i-1} - q_i y_i) \\
>           &= a x_{i+1} + b y_{i+1}
>   \end{aligned}
>   $$
>
> By termination and correctness of the Euclidean algorithm (Post 02), the remainder sequence hits $r_k = 0$ ($k \ge 1$) with $r_{k-1} = \gcd(a, b)$. Evaluating the invariant at $i = k - 1$ gives $a x_{k-1} + b y_{k-1} = \gcd(a, b)$.

### Worked Trace for $(11, 3)$

| $i$ | Quotient $q_i$ | Remainder $r_i$ | $x_i$ | $y_i$ | Check ($11x_i + 3y_i = r_i$) |
| :---: | :---: | :---: | :---: | :---: | :--- |
| $0$ | — | $11$ | $1$ | $0$ | $11(1) + 3(0) = 11$ |
| $1$ | — | $3$ | $0$ | $1$ | $11(0) + 3(1) = 3$ |
| $2$ | $\lfloor 11/3 \rfloor = 3$ | $2$ | $1$ | $-3$ | $11(1) + 3(-3) = 2$ |
| $3$ | $\lfloor 3/2 \rfloor = 1$ | $1$ | $-1$ | $4$ | $11(-1) + 3(4) = 1$ |
| $4$ | $\lfloor 2/1 \rfloor = 2$ | $0$ | — | — | Stop ($r_4 = 0$) |

Row $i = 3$ gives $\gcd(11, 3) = 1$ and $(x, y) = (-1, 4)$.

---

## 2. The Modular Multiplicative Inverse

> [!NOTE] Definition: Modular Multiplicative Inverse
> Given integers $a$ and $m \ge 1$, a **modular multiplicative inverse** of $a$ modulo $m$ is an integer $x$ satisfying $ax \equiv 1 \pmod{m}$, often written $a^{-1} \bmod m$.

> [!THEOREM] Theorem 2: Criterion, Computation & Uniqueness
> An integer $a$ has a modular multiplicative inverse modulo $m$ if and only if $\gcd(a, m) = 1$ ($a$ and $m$ are **coprime**), in which case the inverse is **unique modulo $m$** and is computed directly by the Extended Euclidean Algorithm.

> [!PROOF] Proof of Necessity, Sufficiency & Uniqueness
> - **Necessity ($\exists x,\; ax \equiv 1 \pmod{m} \implies \gcd(a, m) = 1$):**
>   If $ax \equiv 1 \pmod{m}$, then $m \mid (ax - 1)$, so $ax - 1 = km$ for some $k \in \mathbb{Z}$, i.e., $ax + m(-k) = 1$. Any positive common divisor $d = \gcd(a, m)$ divides the linear combination $ax - km = 1$, forcing $d = 1$.
> - **Sufficiency & computation ($\gcd(a, m) = 1 \implies \exists x,\; ax \equiv 1 \pmod{m}$):**
>   Running the Extended Euclidean Algorithm on $(a, m)$ produces integers $x, y$ with $ax + my = 1$. Rearranging gives $ax - 1 = (-y)m$, so $ax \equiv 1 \pmod{m}$; hence $x \bmod m$ is an inverse.
> - **Uniqueness ($\bmod\, m$):**
>   If $x'$ also satisfies $ax' \equiv 1 \pmod{m}$, arithmetic compatibility and associativity give:
>   $$x' \equiv x' \cdot 1 \equiv x'(ax) = (x'a)x \equiv 1 \cdot x = x \pmod{m}$$

---

## 3. Resolving the Cancellation Question

> [!THEOREM] Corollary: Conditional Cancellation
> If $\gcd(c, m) = 1$ and $ac \equiv bc \pmod{m}$, then $a \equiv b \pmod{m}$.

> [!PROOF] Proof
> By Theorem 2, $\gcd(c, m) = 1$ yields $c^{-1}$ with $c \cdot c^{-1} \equiv 1 \pmod{m}$. Multiplying $ac \equiv bc \pmod{m}$ on both sides by $c^{-1}$ gives:
>
> $$a \equiv a(c \cdot c^{-1}) = (ac)c^{-1} \equiv (bc)c^{-1} = b(c \cdot c^{-1}) \equiv b \pmod{m}$$

This explains why $2 \cdot 3 \equiv 2 \cdot 0 \pmod{6}$ in Post 01 could not be canceled ($\gcd(2, 6) = 2 \neq 1$), whereas from $11(-1) + 3(4) = 1$ above, reducing modulo $11$ yields $3^{-1} \equiv 4 \pmod{11}$.

```python
def egcd(a: int, b: int) -> tuple[int, int, int]:
    r0, x0, y0 = a, 1, 0
    r1, x1, y1 = b, 0, 1
    while r1 != 0:
        q = r0 // r1
        r0, r1 = r1, r0 - q * r1
        x0, x1 = x1, x0 - q * x1
        y0, y1 = y1, y0 - q * y1
    return r0, x0, y0

def modinv(a: int, m: int) -> int:
    g, x, _ = egcd(a % m, m)
    if g != 1:
        raise ValueError("modular inverse does not exist")
    return x % m

assert modinv(3, 11) == 4
```

---
title: "Modulo Operation"
type: note
updated: 2026-12-05
sources: []
---

# Modulo Operation

The **modulo operation** ($a \bmod n$) finds the remainder after dividing an integer $a$ (the **dividend**) by a positive integer $n$ (the **modulus**). Its associated equivalence relation is **congruence modulo $n$**, written $a \equiv b \pmod{n}$.

## Definition

- **Modulo remainder ($a \bmod n$):** By Euclidean division, for any integer $a \in \mathbb{Z}$ and modulus $n \in \mathbb{Z}_{>0}$, there exist unique integers $q$ (quotient) and $r$ (remainder) satisfying

$$
a = qn + r, \qquad 0 \le r < n
$$

We define $a \bmod n = r$.

- **Congruence modulo $n$:** Two integers $a, b \in \mathbb{Z}$ are **congruent modulo $n$** when $n$ divides their difference (equivalently, they leave the same remainder upon division by $n$):

$$
a \equiv b \pmod{n} \iff n \mid (a - b) \iff a \bmod n = b \bmod n
$$

## Properties & Proofs

### Equivalence of Divisibility and Equal Remainders

Write $a = q_1 n + r_1$ and $b = q_2 n + r_2$ with $0 \le r_1, r_2 < n$, so $a - b = (q_1 - q_2)n + (r_1 - r_2)$.

- **If $r_1 = r_2$:** Then $a - b = (q_1 - q_2)n$, so $n \mid (a - b)$.
- **If $n \mid (a - b)$:** Because $n \mid (q_1 - q_2)n$, we must also have $n \mid (r_1 - r_2)$. Since $0 \le r_1, r_2 < n$ implies $-n < r_1 - r_2 < n$, the only multiple of $n$ in this interval is $0$, forcing $r_1 = r_2$.

### Compatibility with Arithmetic

Suppose $a \equiv a' \pmod{n}$ and $b \equiv b' \pmod{n}$, so $a - a' = kn$ and $b - b' = \ell n$ for some $k, \ell \in \mathbb{Z}$.

- **Addition & subtraction ($a \pm b \equiv a' \pm b' \pmod{n}$):**

$$
(a \pm b) - (a' \pm b') = (a - a') \pm (b - b') = (k \pm \ell)n \implies n \mid \bigl((a \pm b) - (a' \pm b')\bigr)
$$

- **Multiplication ($ab \equiv a'b' \pmod{n}$):** Substituting $a = a' + kn$ and $b = b' + \ell n$ gives:

$$
ab = (a' + kn)(b' + \ell n) = a'b' + (a'\ell + b'k + k\ell n)n \implies ab - a'b' = (a'\ell + b'k + k\ell n)n
$$

- **Exponentiation ($a^m \equiv (a')^m \pmod{n}$ for $m \ge 1$):** Follows by induction on $m$: the base case $m = 1$ holds by assumption, and if $a^m \equiv (a')^m \pmod{n}$, multiplying by $a \equiv a' \pmod{n}$ gives $a^{m+1} \equiv (a')^{m+1} \pmod{n}$.

Note that congruence does **not** allow arbitrary division/cancellation: for example, $2 \cdot 3 \equiv 2 \cdot 0 \pmod{6}$, yet $3 \not\equiv 0 \pmod{6}$.

## Examples

- **Positive and negative dividends:** $17 = 3 \cdot 5 + 2 \implies 17 \bmod 5 = 2$, and $-3 = (-1) \cdot 5 + 2 \implies (-3) \bmod 5 = 2$. Both satisfy $17 \equiv -3 \pmod{5}$ since $5 \mid (17 - (-3)) = 20$.
- **Clock arithmetic ($\bmod\, 12$):** $9 + 5 = 14 \equiv 2 \pmod{12}$ ($5$ hours after $9$:00 is $2$:00).
- **Modular reduction before multiplying:** To find the last digit of $23 \cdot 47$ ($\bmod\, 10$), reduce first: $23 \equiv 3 \pmod{10}$ and $47 \equiv 7 \pmod{10}$, so $23 \cdot 47 \equiv 3 \cdot 7 = 21 \equiv 1 \pmod{10}$.

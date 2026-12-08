---
title: "Modular Arithmetic: Remainders, Congruence, and Arithmetic Rules"
subtitle: "From Euclidean division to congruence equivalence, arithmetic compatibility, and why naive cancellation fails"
slug: "modulo-operation"
lang: "en"
date: "2026-12-07"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 01"
order: 1
summary: "Covers Euclidean division, congruence modulo n, compatibility with addition, multiplication, and exponentiation, and a crisp counterexample showing why arbitrary cancellation fails."
sources:
  - wiki/notes/modulo-operation.md
---

# Modular Arithmetic: Remainders, Congruence, and Arithmetic Rules

In cryptography, calculations rarely stay over the infinite set of integers $\mathbb{Z}$. Instead, numbers wrap around inside a finite cyclic range—a mechanism governed by the **modulo operation** and **congruence modulo $n$**.

---

## 1. Euclidean Division & the Modulo Operation

Everything begins with **Euclidean division**: for any integer **dividend** $a \in \mathbb{Z}$ and positive integer **modulus** $n \in \mathbb{Z}_{>0}$, there exist **unique** integers $q$ (**quotient**) and $r$ (**remainder**) such that:

$$
a = qn + r, \qquad 0 \le r < n
$$

We define $a \bmod n = r$. Notice how the non-negativity constraint $0 \le r < n$ handles negative dividends:

- $17 = 3 \cdot 5 + 2 \implies 17 \bmod 5 = 2$
- $-3 = (-1) \cdot 5 + 2 \implies (-3) \bmod 5 = 2$

Unlike truncation-based `%` operators in languages such as C or Java, mathematical modular reduction always lands inside $\{0, 1, \dots, n - 1\}$.

---

## 2. Congruence Modulo $n$

Rather than computing a single remainder, number theory often asks when two integers land on the **same remainder** modulo $n$.

> [!NOTE] Definition: Congruence Modulo $n$
> Two integers $a, b \in \mathbb{Z}$ are **congruent modulo $n$** when $n$ divides their difference:
>
> $$
> a \equiv b \pmod{n} \iff n \mid (a - b)
> $$

This divisibility definition is completely equivalent to leaving the same Euclidean remainder upon division by $n$:

> [!PROOF] Equivalence of Divisibility and Equal Remainders
> Write $a = q_1 n + r_1$ and $b = q_2 n + r_2$ with $0 \le r_1, r_2 < n$. Subtracting gives:
>
> $$
> a - b = (q_1 - q_2)n + (r_1 - r_2)
> $$
>
> - **If $r_1 = r_2$:** Then $a - b = (q_1 - q_2)n$, so $n \mid (a - b)$.
> - **If $n \mid (a - b)$:** Because $n \mid (q_1 - q_2)n$, we must also have $n \mid (r_1 - r_2)$. Since $0 \le r_1, r_2 < n$ implies $-n < r_1 - r_2 < n$, the only multiple of $n$ in this interval is $0$, forcing $r_1 = r_2$.

Because congruence satisfies reflexivity, symmetry, and transitivity, it forms an **equivalence relation** on $\mathbb{Z}$. For instance, $17 \equiv -3 \pmod{5}$ since $5 \mid (17 - (-3)) = 20$.

---

## 3. Compatibility with Arithmetic

Congruence is practical precisely because you can reduce numbers **mid-computation** without changing the final remainder. Suppose $a \equiv a' \pmod{n}$ and $b \equiv b' \pmod{n}$, so $a - a' = kn$ and $b - b' = \ell n$ for some $k, \ell \in \mathbb{Z}$:

1. **Addition & subtraction ($a \pm b \equiv a' \pm b' \pmod{n}$):**
   $$
   (a \pm b) - (a' \pm b') = (a - a') \pm (b - b') = (k \pm \ell)n
   $$
2. **Multiplication ($ab \equiv a'b' \pmod{n}$):** Substituting $a = a' + kn$ and $b = b' + \ell n$ yields:
   $$
   ab = (a' + kn)(b' + \ell n) = a'b' + (a'\ell + b'k + k\ell n)n
   $$
3. **Exponentiation ($a^m \equiv (a')^m \pmod{n}$ for $m \ge 1$):** Follows by induction on $m$—the base case $m = 1$ holds by assumption, and multiplying $a^m \equiv (a')^m \pmod{n}$ by $a \equiv a' \pmod{n}$ yields $a^{m+1} \equiv (a')^{m+1} \pmod{n}$.

### Examples

- **Clock arithmetic ($\bmod\, 12$):** $9 + 5 = 14 \equiv 2 \pmod{12}$ ($5$ hours after $9$:00 is $2$:00).
- **Modular reduction before multiplying:** To find the last digit of $23 \cdot 47$ ($\bmod\, 10$), reduce first:

$$
23 \equiv 3 \pmod{10}, \quad 47 \equiv 7 \pmod{10} \implies 23 \cdot 47 \equiv 3 \cdot 7 = 21 \equiv 1 \pmod{10}
$$

This same property keeps intermediate numbers bounded during large **modular exponentiation**.

---

## 4. Why Arbitrary Cancellation Fails

Addition, subtraction, multiplication, and exponentiation all carry over cleanly—but **division** does not.

> [!WARNING] No Arbitrary Cancellation
> Consider modulus $n = 6$:
>
> $$
> 2 \cdot 3 = 6 \equiv 0 \equiv 2 \cdot 0 \pmod{6}
> $$
>
> Canceling $2$ from both sides as in ordinary integer arithmetic would falsely conclude $3 \equiv 0 \pmod{6}$.

In modular arithmetic, you cannot divide by an arbitrary integer. Knowing exactly when a factor $a$ can be canceled modulo $n$—that is, when a **modular multiplicative inverse** exists—requires greatest common divisors, which will be our next step.

```python
# Modular arithmetic in Python preserves 0 <= r < n even for negative dividends
assert (-3) % 5 == 2
assert 17 % 5 == 2

# Counterexample to arbitrary cancellation modulo 6
assert (2 * 3) % 6 == (2 * 0) % 6 == 0
assert 3 % 6 != 0
```

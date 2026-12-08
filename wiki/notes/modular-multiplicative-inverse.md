---
title: "Modular Multiplicative Inverse"
type: note
updated: 2026-12-05
sources: []
---

# Modular Multiplicative Inverse

Given integers $a$ and $m \ge 1$, a **modular multiplicative inverse** of $a$ [[modulo-operation|modulo]] $m$ is an integer $x$ satisfying

$$
ax \equiv 1 \pmod{m}
$$

often written $a^{-1} \bmod m$.

## Criterion & Computation

An integer $a$ has a modular multiplicative inverse modulo $m$ if and only if $\gcd(a, m) = 1$, in which case the inverse is **unique modulo $m$** and is computed directly by the [[extended-euclidean-algorithm]].

## Proof

### Necessity ($\exists x,\; ax \equiv 1 \pmod{m} \implies \gcd(a, m) = 1$)

If $ax \equiv 1 \pmod{m}$, then $m \mid (ax - 1)$, so $ax - 1 = km$ for some $k \in \mathbb{Z}$, i.e.:

$$
ax + m(-k) = 1
$$

Let $d = \gcd(a, m) > 0$. Since $d \mid a$ and $d \mid m$, $d$ divides the linear combination $ax - km = 1$, forcing $d = 1$.

### Sufficiency & Computation ($\gcd(a, m) = 1 \implies \exists x,\; ax \equiv 1 \pmod{m}$)

When $\gcd(a, m) = 1$, running the [[extended-euclidean-algorithm]] on $(a, m)$ produces integers $x, y$ satisfying [[bezouts-identity]]:

$$
ax + my = 1
$$

Rearranging gives $ax - 1 = (-y)m$, so $m \mid (ax - 1)$, i.e.:

$$
ax \equiv 1 \pmod{m}
$$

Hence $x \bmod m$ is a modular multiplicative inverse of $a$ modulo $m$.

### Uniqueness ($\bmod\, m$)

Suppose $x'$ is any other integer satisfying $ax' \equiv 1 \pmod{m}$. Using $ax \equiv 1 \pmod{m}$ and associativity of multiplication modulo $m$:

$$
x' \equiv x' \cdot 1 \equiv x'(ax) = (x'a)x \equiv 1 \cdot x = x \pmod{m}
$$

Therefore $a^{-1} \bmod m$ is unique modulo $m$.

## Example

Find $3^{-1} \bmod 11$:

Running the [[extended-euclidean-algorithm]] on $(11, 3)$ yields $\gcd(11, 3) = 1$ with:

$$
11(-1) + 3(4) = 1
$$

Reducing modulo $11$ gives $3 \cdot 4 \equiv 1 \pmod{11}$, so $3^{-1} \equiv 4 \pmod{11}$.

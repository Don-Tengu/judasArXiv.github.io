---
title: "Fermat's Little Theorem"
type: note
updated: 2026-12-05
sources: []
---

# Fermat's Little Theorem

**Fermat's Little Theorem** states that if $p$ is prime and $p \nmid a$, then

$$
a^{p - 1} \equiv 1 \pmod{p}
$$

Equivalently, for **every** integer $a$:

$$
a^p \equiv a \pmod{p}
$$

## Proof

- **Case $p \mid a$:** $a \equiv 0 \pmod{p} \implies a^p \equiv 0 \equiv a \pmod{p}$.
- **Case $p \nmid a$:** Multiplication by $a$ permutes the nonzero residues $\{1, \dots, p - 1\} \bmod p$ (the [[abelian-group]] $(\mathbb{Z}/p\mathbb{Z})^\times$, see [[integers-modulo-n]]):

$$
a i \equiv a j \pmod{p} \implies p \mid a(i - j) \xrightarrow{\gcd(a, p) = 1} p \mid (i - j) \implies i = j \quad (1 \le i, j \le p - 1)
$$

Multiplying all elements together:

$$
\prod_{i=1}^{p - 1} (a i) \equiv \prod_{i=1}^{p - 1} i \pmod{p} \implies a^{p - 1}(p - 1)! \equiv (p - 1)! \pmod{p}
$$

Since $\gcd((p - 1)!, p) = 1$, canceling $(p - 1)!$ via its inverse (from [[bezouts-identity]]) yields $a^{p - 1} \equiv 1 \pmod{p}$, and multiplying by $a$ gives $a^p \equiv a \pmod{p}$. (In [[group]] terms, this follows from Lagrange's theorem ([[coset]]) on $(\mathbb{Z}/p\mathbb{Z})^\times$ of [[order-of-an-element|order]] $p - 1$.)

## Converse & Primality Testing

The converse fails in general: composite integers $n$ satisfying $a^{n - 1} \equiv 1 \pmod{n}$ for all $\gcd(a, n) = 1$ are **Carmichael numbers** (characterized by $\lambda(n) \mid (n - 1)$, where $\lambda$ is [[carmichaels-totient-function]]). Examining square roots of unity strengthens this into probabilistic primality tests such as Miller–Rabin.

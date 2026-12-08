---
title: "Euler's Theorem"
type: note
updated: 2026-12-05
sources: []
---

# Euler's Theorem

**Euler's Theorem** generalizes [[fermats-little-theorem]] from prime moduli to any positive integer $n$: for any integer $a$ with $\gcd(a, n) = 1$,

$$
a^{\varphi(n)} \equiv 1 \pmod{n}
$$

where $\varphi(n)$ is **Euler's totient function**.

## Euler's Totient Function $\varphi(n)$

$\varphi(n) = \lvert (\mathbb{Z}/n\mathbb{Z})^\times \rvert$ counts $\{x \in \{1, \dots, n\} \mid \gcd(x, n) = 1\}$, the [[order-of-an-element|order]] of the multiplicative [[unit-group]] $(\mathbb{Z}/n\mathbb{Z})^\times$ ([[integers-modulo-n]]).

- **Prime power ($p^k$):** Excluding the $p^{k - 1}$ multiples $\{p, 2p, \dots, p^{k - 1} p\}$ from $\{1, \dots, p^k\}$ gives:

$$
\varphi(p^k) = p^k - p^{k - 1} = p^{k - 1}(p - 1)
$$

- **Multiplicativity ($\gcd(a, b) = 1$):** By the [[chinese-remainder-theorem]], $(\mathbb{Z}/ab\mathbb{Z})^\times \cong (\mathbb{Z}/a\mathbb{Z})^\times \times (\mathbb{Z}/b\mathbb{Z})^\times$, so $\varphi(ab) = \varphi(a)\varphi(b)$. For distinct primes $n = pq$, $\varphi(n) = (p - 1)(q - 1)$.

## Proof

Let $R = \{r_1, \dots, r_{\varphi(n)}\}$ be the integers in $\{1, \dots, n\}$ coprime to $n$, and let $\gcd(a, n) = 1$.

- **Permutation of $R$:** Each $a r_i$ satisfies $\gcd(a r_i, n) = 1$, and all $\varphi(n)$ products are distinct $\bmod\, n$:

$$
a r_i \equiv a r_j \pmod{n} \implies n \mid a(r_i - r_j) \xrightarrow{\gcd(a, n) = 1} n \mid (r_i - r_j) \implies r_i = r_j
$$

- **Product & cancellation:** Letting $P = \prod_{i=1}^{\varphi(n)} r_i$, we have $\gcd(P, n) = 1$, so $P^{-1} \bmod n$ exists by [[bezouts-identity]]:

$$
\prod_{i=1}^{\varphi(n)} (a r_i) \equiv \prod_{i=1}^{\varphi(n)} r_i \pmod{n} \implies a^{\varphi(n)} P \equiv P \pmod{n} \implies a^{\varphi(n)} \equiv 1 \pmod{n}
$$

(In [[group]] terms, this is Lagrange's theorem ([[coset]]) on $(\mathbb{Z}/n\mathbb{Z})^\times$, i.e., $a^{\lvert G \rvert} = e$ from [[order-of-an-element]]; [[carmichaels-totient-function]] $\lambda(n)$ gives the [[group-exponent]], the smallest such exponent.)

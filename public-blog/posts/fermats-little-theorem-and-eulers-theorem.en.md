---
title: "Fermat's Little Theorem & Euler's Theorem"
subtitle: "Cyclic wraparound inside the unit group (Z/nZ)*, proved both elementarily and via Lagrange's theorem"
slug: "fermats-little-theorem-and-eulers-theorem"
lang: "en"
date: "2026-12-08"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 06"
order: 6
summary: "Proves Fermat's Little Theorem and Euler's Theorem via both residue-permutation arguments and Lagrange's theorem, and derives phi(p^k) and phi(pq) = (p-1)(q-1) by direct counting."
sources:
  - wiki/notes/fermats-little-theorem.md
  - wiki/notes/eulers-theorem.md
---

# Fermat's Little Theorem & Euler's Theorem

In Post 05 we proved that in every finite group $G$, raising any element to the group order yields the identity: $g^{\lvert G \rvert} = e$. Applying that directly to the **unit group** $(\mathbb{Z}/n\mathbb{Z})^\times$ constructed in Post 04 delivers the two foundational exponentiation theorems of public-key cryptography.

---

## 1. Fermat's Little Theorem

Start with a prime modulus $p$, where every non-zero residue in $\{1, \dots, p - 1\}$ is coprime to $p$, forming the unit group $(\mathbb{Z}/p\mathbb{Z})^\times$ of order $p - 1$.

> [!THEOREM] Theorem 1: Fermat's Little Theorem
> If $p$ is prime and $p \nmid a$, then:
>
> $$a^{p - 1} \equiv 1 \pmod{p}$$
>
> Equivalently, for **every** integer $a \in \mathbb{Z}$:
>
> $$a^p \equiv a \pmod{p}$$

> [!PROOF] Two Proofs (Permutation Cancellation & Lagrange's Theorem)
> **Method 1 (Elementary permutation):**
> - **Case $p \mid a$:** $a \equiv 0 \pmod{p} \implies a^p \equiv 0 \equiv a \pmod{p}$.
> - **Case $p \nmid a$:** Multiplying $\{1, \dots, p - 1\}$ by $a$ produces residues that are all non-zero (since $p \nmid a$ and $p \nmid i$) and pairwise distinct modulo $p$ (using conditional cancellation from Post 03 since $\gcd(a, p) = 1$):
>   $$ai \equiv aj \pmod{p} \implies p \mid a(i - j) \implies p \mid (i - j) \implies i = j \quad (1 \le i, j \le p - 1)$$
>   Hence $\{a\cdot 1, \dots, a(p-1)\}$ permutes $\{1, \dots, p-1\} \bmod p$. Multiplying all elements together gives:
>   $$\prod_{i=1}^{p-1} (ai) \equiv \prod_{i=1}^{p-1} i \pmod{p} \implies a^{p-1}(p-1)! \equiv (p-1)! \pmod{p}$$
>   Because $\gcd((p - 1)!, p) = 1$, canceling $(p - 1)!$ yields $a^{p - 1} \equiv 1 \pmod{p}$, and multiplying by $a$ gives $a^p \equiv a \pmod{p}$.
>
> **Method 2 (Lagrange's theorem):**
> When $p \nmid a$, $[a]_p \in (\mathbb{Z}/p\mathbb{Z})^\times$, which has order $p - 1$ (Post 04). By Theorem 3(3) of Post 05 ($g^{\lvert G \rvert} = e$), $[a]_p^{p - 1} = [1]_p$, i.e., $a^{p - 1} \equiv 1 \pmod{p}$.

### Failure of the Converse

The converse does not hold in general: composite integers $n$ satisfying $a^{n - 1} \equiv 1 \pmod{n}$ for every $\gcd(a, n) = 1$ are called **Carmichael numbers** (the smallest is $561 = 3 \cdot 11 \cdot 17$). Practical primality tests such as Miller–Rabin strengthen Fermat's check by inspecting square roots of $1$.

---

## 2. Euler's Totient Function $\varphi(n)$

For a general modulus $n \in \mathbb{Z}_{>0}$, **Euler's totient function** $\varphi(n)$ counts the size of the unit group $(\mathbb{Z}/n\mathbb{Z})^\times$:

$$\varphi(n) = \lvert (\mathbb{Z}/n\mathbb{Z})^\times \rvert = \bigl\lvert \{x \in \{1, \dots, n\} : \gcd(x, n) = 1\} \bigr\rvert$$

> [!THEOREM] Theorem 2: Totients of Prime Powers and Semiprimes
> 1. For any prime $p$ and integer $k \ge 1$:
>    $$\varphi(p^k) = p^k - p^{k - 1} = p^{k - 1}(p - 1)$$
> 2. For any two distinct primes $p \neq q$:
>    $$\varphi(pq) = (p - 1)(q - 1)$$

> [!PROOF] Proof by Direct Counting
> 1. **Prime powers $\varphi(p^k)$:** Among $\{1, \dots, p^k\}$, an integer fails to be coprime to $p^k$ if and only if it is a multiple of $p$. There are $p^{k - 1}$ such multiples $\{p, 2p, \dots, p^{k - 1}p\}$, leaving $\varphi(p^k) = p^k - p^{k - 1} = p^{k - 1}(p - 1)$.
> 2. **Semiprimes $\varphi(pq)$ (inclusion–exclusion):** Among $\{1, \dots, pq\}$, non-coprime integers are multiples of $p$ or $q$:
>    - Multiples of $p$: $\{p, 2p, \dots, qp\}$ ($q$ integers).
>    - Multiples of $q$: $\{q, 2q, \dots, pq\}$ ($p$ integers).
>    - Multiples of both ($pq$, since $p \neq q$ are prime): just $1$ integer ($pq$), subtracted twice and therefore added back once.
>    Hence $\varphi(pq) = pq - q - p + 1 = (p - 1)(q - 1)$.

*(In the next post on the Chinese Remainder Theorem, we will generalize this to full multiplicativity $\varphi(ab) = \varphi(a)\varphi(b)$ for any coprime $a, b$.)*

---

## 3. Euler's Theorem

> [!THEOREM] Theorem 3: Euler's Theorem
> For any positive integer $n$ and any integer $a$ with $\gcd(a, n) = 1$:
>
> $$a^{\varphi(n)} \equiv 1 \pmod{n}$$

> [!PROOF] Two Proofs (Coprime Permutation & Lagrange's Theorem)
> **Method 1 (Elementary permutation):**
> Let $R = \{r_1, \dots, r_{\varphi(n)}\}$ be the integers in $\{1, \dots, n\}$ coprime to $n$. Since $\gcd(a, n) = 1$ and $\gcd(r_i, n) = 1$, each product $a r_i$ also satisfies $\gcd(a r_i, n) = 1$, and all $\varphi(n)$ products are distinct modulo $n$:
>
> $$a r_i \equiv a r_j \pmod{n} \implies n \mid a(r_i - r_j) \xrightarrow{\gcd(a, n) = 1} n \mid (r_i - r_j) \implies r_i = r_j$$
>
> Thus $\{a r_i \bmod n\}$ permutes $R$. Letting $P = \prod_{i=1}^{\varphi(n)} r_i$, we have $\gcd(P, n) = 1$, so canceling $P$ gives:
>
> $$\prod_{i=1}^{\varphi(n)} (a r_i) \equiv \prod_{i=1}^{\varphi(n)} r_i \pmod{n} \implies a^{\varphi(n)} P \equiv P \pmod{n} \implies a^{\varphi(n)} \equiv 1 \pmod{n}$$
>
> **Method 2 (Lagrange's theorem):**
> Since $[a]_n \in (\mathbb{Z}/n\mathbb{Z})^\times$ and $\lvert (\mathbb{Z}/n\mathbb{Z})^\times \rvert = \varphi(n)$, Theorem 3(3) of Post 05 gives $[a]_n^{\varphi(n)} = [1]_n$, i.e., $a^{\varphi(n)} \equiv 1 \pmod{n}$.

Euler's theorem brings us to the doorstep of RSA, leaving two pieces to complete: finding the *smallest* universal exponent $\exp\bigl((\mathbb{Z}/n\mathbb{Z})^\times\bigr)$, and handling messages not coprime to $n = pq$. Next, the **Chinese Remainder Theorem** and **Carmichael's $\lambda(n)$** resolve both.

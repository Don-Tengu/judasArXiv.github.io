---
title: "Carmichael's Totient Function λ(n): The Tightest Modular Exponent"
subtitle: "Using CRT decomposition and group exponents to refine Euler's totient down to λ(pq) = lcm(p - 1, q - 1)"
slug: "carmichaels-totient-function"
lang: "en"
date: "2026-12-08"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 07B"
order: 8
summary: "Applies the group exponent theorem (Post 05) and CRT isomorphism (Post 07A) to derive the exact formula for Carmichael's totient λ(n) across prime powers, powers of 2, and semiprimes n = pq."
sources:
  - wiki/notes/carmichaels-totient-function.md
---

# Carmichael's Totient Function $\lambda(n)$: The Tightest Modular Exponent

Euler's theorem (Post 06) guarantees $a^{\varphi(n)} \equiv 1 \pmod{n}$ whenever $\gcd(a, n) = 1$, yet $\varphi(n)$ is often larger than necessary. In the group-theoretic language of Post 05, **Carmichael's totient function** $\lambda(n)$ is the **group exponent** of $(\mathbb{Z}/n\mathbb{Z})^\times$:

$$\lambda(n) = \exp\bigl((\mathbb{Z}/n\mathbb{Z})^\times\bigr) = \min\bigl\{m \in \mathbb{Z}_{>0} : \forall a \text{ with } \gcd(a, n) = 1,\; a^m \equiv 1 \pmod{n}\bigr\}$$

By Post 05 Theorem 4(1), $\lambda(n)$ always divides $\varphi(n)$.

---

## 1. Formula via Prime Factorization

> [!THEOREM] Theorem 1: Formula for $\lambda(n)$
> For $n = \prod_{i=1}^k p_i^{e_i}$ (distinct primes $p_i$, $e_i \ge 1$):
>
> $$\lambda(n) = \operatorname{lcm}\bigl(\lambda(p_1^{e_1}), \dots, \lambda(p_k^{e_k})\bigr)$$
>
> where:
> - $\lambda(1) = 1$
> - Odd prime power $p^e$ (or $p^e \in \{2, 4\}$): $\lambda(p^e) = \varphi(p^e) = p^{e - 1}(p - 1)$
> - Powers of $2$ ($e \ge 3$): $\lambda(2^e) = 2^{e - 2} = \frac{1}{2}\varphi(2^e)$
>
> In particular, for distinct odd primes $n = pq$:
>
> $$\lambda(pq) = \operatorname{lcm}(p - 1, q - 1) = \frac{\varphi(pq)}{\gcd(p - 1, q - 1)} \le \frac{1}{2}\varphi(pq)$$

---

## 2. CRT Reduction & Small Cases

*(For $n = 1$, $(\mathbb{Z}/1\mathbb{Z})^\times = \{[0]_1\}$ is the trivial group, so $\lambda(1) = 1$.)*

> [!PROOF] Step 1 & 2: CRT Reduction and $p^e \in \{2, 4\}$
> **1. CRT reduction:** Because prime powers $p_1^{e_1}, \dots, p_k^{e_k}$ are pairwise coprime, Post 07A Theorem 1 gives:
> $$(\mathbb{Z}/n\mathbb{Z})^\times \cong \prod_{i=1}^k (\mathbb{Z}/p_i^{e_i}\mathbb{Z})^\times$$
> Applying isomorphism invariance and the direct-product formula for group exponents (Post 05 Theorem 4(2)):
> $$\lambda(n) = \exp\bigl((\mathbb{Z}/n\mathbb{Z})^\times\bigr) = \operatorname{lcm}\Bigl(\exp\bigl((\mathbb{Z}/p_1^{e_1}\mathbb{Z})^\times\bigr), \dots, \exp\bigl((\mathbb{Z}/p_k^{e_k}\mathbb{Z})^\times\bigr)\Bigr) = \operatorname{lcm}\bigl(\lambda(p_1^{e_1}), \dots, \lambda(p_k^{e_k})\bigr)$$
>
> **2. Small cases $p^e \in \{2, 4\}$:**
> - $(\mathbb{Z}/2\mathbb{Z})^\times = \{[1]_2\}$ has only the identity, so $\lambda(2) = 1 = \varphi(2)$.
> - $(\mathbb{Z}/4\mathbb{Z})^\times = \{[1]_4, [3]_4\}$ has $\operatorname{ord}_4([1]_4) = 1$ and $\operatorname{ord}_4([3]_4) = 2$ ($3^2 = 9 \equiv 1 \pmod 4$), so $\lambda(4) = \operatorname{lcm}(1, 2) = 2 = \varphi(4)$.

---

## 3. Odd Prime Powers $p^e$ ($p \ge 3,\; e \ge 1$)

> [!THEOREM] Lemma: Polynomial Root Bound Modulo $p$
> Any nonzero congruence $f(x) = \sum_{j=0}^d a_j x^j \equiv 0 \pmod{p}$ with $p \nmid a_d$ has at most $d$ roots modulo $p$.

> [!PROOF] Proof of Lemma & Odd Prime Powers
> **1. Lemma (induction on $d \ge 0$):**
> - $d = 0$: $f(x) = a_0 \not\equiv 0 \pmod{p}$ has $0 \le 0$ roots.
> - $d \ge 1$: If $f$ has a root $r$ ($f(r) \equiv 0 \pmod{p}$), subtracting $f(r)$ and factoring $x^j - r^j = (x - r)\sum_{i=0}^{j-1} r^i x^{j-1-i}$ gives $f(x) \equiv (x - r)q(x) \pmod{p}$, where $\deg q = d - 1$ and leading coefficient $a_d$ satisfies $p \nmid a_d$. Because $\mathbb{Z}/p\mathbb{Z}$ is a field and hence an integral domain (Post 04 Theorem 3(3)), $x \equiv r \pmod{p}$ or $q(x) \equiv 0 \pmod{p}$; by induction, $f$ has at most $1 + (d - 1) = d$ roots.
>
> **2. Base $e = 1$ ($\lambda(p) = p - 1$):**
> Every $x \in (\mathbb{Z}/p\mathbb{Z})^\times$ satisfies $x^m - 1 \equiv 0 \pmod{p}$ for $m = \lambda(p)$, so the lemma forces $p - 1 \le m$. Combined with $m \mid \varphi(p) = p - 1$ (Post 05 Theorem 4(1)), we get $\lambda(p) = p - 1$. By Post 05 Theorem 4(3), $(\mathbb{Z}/p\mathbb{Z})^\times$ contains an element $g$ of order $\operatorname{ord}_p(g) = p - 1$.
>
> **3. Order-$(p - 1)$ factor for $e \ge 2$:**
> Let $h = g^{p^{e - 1}}$. Since $\gcd(g, p^e) = 1$, Euler's theorem gives $h^{p - 1} = g^{\varphi(p^e)} \equiv 1 \pmod{p^e}$, so $\operatorname{ord}_{p^e}(h) \mid (p - 1)$. Conversely, if $h^k \equiv 1 \pmod{p^e}$, reducing modulo $p$ and iterating Fermat's Little Theorem ($g^p \equiv g \pmod{p}$) gives $h \equiv g \pmod{p}$, whence $g^k \equiv 1 \pmod{p}$ and $(p - 1) \mid k$. Thus $\operatorname{ord}_{p^e}(h) = p - 1$.
>
> **4. Order-$p^{e - 1}$ factor for $e \ge 2$:**
> Induct on $k \ge 0$ to prove $(1 + p)^{p^k} = 1 + p^{k + 1} t_k$ with $p \nmid t_k$ ($k = 0$: $1 + p = 1 + p^1 \cdot 1$). For $k \to k + 1$:
> $$(1 + p)^{p^{k + 1}} = (1 + p^{k + 1} t_k)^p = 1 + p^{k + 2} t_k + \sum_{j=2}^p \binom{p}{j} p^{j(k + 1)} t_k^j$$
> For $2 \le j < p$, $p \mid \binom{p}{j}$ and $j(k + 1) \ge k + 2$; for $j = p \ge 3$, $p(k + 1) \ge k + 3$. Every term in the sum is divisible by $p^{k + 3}$, giving $(1 + p)^{p^{k + 1}} = 1 + p^{k + 2} t_{k + 1}$ with $t_{k + 1} \equiv t_k \not\equiv 0 \pmod{p}$.
>
> Evaluating at $k = e - 1$ and $k = e - 2$ gives $(1 + p)^{p^{e - 1}} \equiv 1 \pmod{p^e}$ and $(1 + p)^{p^{e - 2}} \not\equiv 1 \pmod{p^e}$, forcing $\operatorname{ord}_{p^e}(1 + p) = p^{e - 1}$.
>
> **5. Conclusion:** Both $p - 1$ and $p^{e - 1}$ divide $\lambda(p^e) = \operatorname{lcm}\{\operatorname{ord}_{p^e}(x)\}$; since $\gcd(p - 1, p^{e - 1}) = 1$, $\varphi(p^e) \mid \lambda(p^e)$, and combining with $\lambda(p^e) \mid \varphi(p^e)$ gives $\lambda(p^e) = \varphi(p^e)$.

---

## 4. Powers of $2$ ($e \ge 3$) & Distinct Odd Primes $n = pq$

> [!PROOF] Proof of Steps 4 & 5
> **1. Upper bound $\lambda(2^e) \mid 2^{e - 2}$:**
> Any odd integer $a = 2k + 1$ satisfies $a^{2^{e - 2}} \equiv 1 \pmod{2^e}$ for $e \ge 3$ by induction: at $e = 3$, $(2k + 1)^2 = 4k(k + 1) + 1 \equiv 1 \pmod{8}$ since $2 \mid k(k+1)$; for $e \to e + 1$, squaring $a^{2^{e - 2}} = 1 + 2^e m$ gives $1 + 2^{e + 1}m + 2^{2e}m^2 \equiv 1 \pmod{2^{e + 1}}$ ($2e > e + 1$). Hence $\lambda(2^e) \mid 2^{e - 2}$.
>
> **2. Exact order of $a = 5$:**
> Inductively, $5^{2^{e - 3}} = 1 + 2^{e - 1}u$ with odd $u$ for all $e \ge 3$ ($e = 3$: $5^1 = 1 + 2^2 \cdot 1$; squaring gives $1 + 2^e(u + 2^{e - 2}u^2)$ with $u + 2^{e - 2}u^2$ odd). Writing $u = 2q + 1$ gives $5^{2^{e - 3}} \equiv 1 + 2^{e - 1} \not\equiv 1 \pmod{2^e}$, so $\operatorname{ord}_{2^e}(5) \nmid 2^{e - 3}$, forcing $\operatorname{ord}_{2^e}(5) = 2^{e - 2}$ and thus $\lambda(2^e) = 2^{e - 2} = \frac{1}{2}\varphi(2^e)$.
>
> **3. Distinct odd primes $n = pq$:**
> By CRT reduction and $e = 1$:
> $$\lambda(pq) = \operatorname{lcm}(p - 1, q - 1) = \frac{(p - 1)(q - 1)}{\gcd(p - 1, q - 1)} = \frac{\varphi(pq)}{\gcd(p - 1, q - 1)}$$
> Since $p - 1$ and $q - 1$ are both even, $\gcd(p - 1, q - 1) \ge 2$, yielding $\lambda(pq) \le \frac{1}{2}\varphi(pq)$.

With $\lambda(n)$ in place, we have every mathematical ingredient ready. In our final post of the series, we assemble them into the complete **RSA cryptosystem**.

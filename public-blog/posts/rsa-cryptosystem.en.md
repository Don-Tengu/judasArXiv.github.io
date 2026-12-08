---
title: "The RSA Cryptosystem: Keygen, Universal Correctness & Fast CRT"
subtitle: "Assembling Posts 01–07 into RSA—proving decryption works for every message, deriving 4x RSA-CRT speedup, and analyzing real-world attacks"
slug: "rsa-cryptosystem"
lang: "en"
date: "2026-12-08"
updated: "2026-12-08"
tags: [Cryptography]
series: "Cryptography Foundations · 08"
order: 9
summary: "Combines the Extended Euclidean Algorithm, Fermat's Little Theorem, Euler's Theorem, Carmichael's lambda, and the Chinese Remainder Theorem into the complete RSA cryptosystem with universal correctness and fault-attack proofs."
sources:
  - wiki/notes/rsa-cryptosystem.md
---

# The RSA Cryptosystem: Keygen, Universal Correctness & Fast CRT

Across Posts 01–07 we built every prerequisite from scratch: modular congruence, the Extended Euclidean Algorithm, unit groups, Fermat's Little Theorem, Euler's Theorem, the Chinese Remainder Theorem (CRT), and Carmichael's $\lambda(n)$.

Now we assemble them into the **RSA cryptosystem** (Rivest–Shamir–Adleman, 1977), whose security rests on the presumed hardness of factoring large semiprimes $n = pq$ and computing $e$-th roots modulo $n$.

---

## 1. Key Generation, Encryption & Decryption

### Key Generation
1. Sample two distinct large primes $p$ and $q$ of roughly equal bit length (typically via Miller–Rabin primality tests rooted in Fermat's Little Theorem, Post 06).
2. Compute $n = pq$ (the key size, e.g., $2048$ or $3072$ bits).
3. Compute **Carmichael's totient** $\lambda(n) = \operatorname{lcm}(p - 1, q - 1)$ (Post 07B; classical textbooks use $\varphi(n) = (p - 1)(q - 1)$ from Post 06, and since $\lambda(n) \mid \varphi(n)$, reducing modulo $\lambda(n)$ can yield a smaller private exponent).
4. Choose public exponent $e$ with $1 < e < \lambda(n)$ and $\gcd(e, \lambda(n)) = 1$ (commonly $e = 65537$).
5. Compute private exponent $d \equiv e^{-1} \pmod{\lambda(n)}$ via the Extended Euclidean Algorithm (Post 03).

The **public key** is $(n, e)$ and the **private key** is $(n, d)$ (often stored alongside CRT parameters $(p, q, d_p, d_q, q_{\text{inv}})$).

### Encryption & Decryption
For any message $m \in \{0, 1, \dots, n - 1\}$:
- **Encryption:** $c \equiv m^e \pmod{n}$
- **Decryption:** $m \equiv c^d \pmod{n}$

---

## 2. Universal Correctness Proof

> [!THEOREM] Theorem 1: Universal RSA Correctness
> Let $n = pq$ ($p \neq q$ odd primes) and $ed \equiv 1 \pmod{\lambda(n)}$ (or $\pmod{\varphi(n)}$). Then for **every** message $m \in \{0, 1, \dots, n - 1\}$:
>
> $$(m^e)^d \equiv m \pmod{n}$$

> [!PROOF] Proof
> Write $ed = 1 + k\lambda(n)$ for some $k \in \mathbb{Z}_{\ge 0}$.
>
> - **Coprime case ($\gcd(m, n) = 1$):** By definition of $\lambda(n)$ in Post 07B (or Euler's theorem in Post 06 when using $\varphi(n)$), $m^{\lambda(n)} \equiv 1 \pmod{n}$, so:
>   $$m^{ed} = m^{1 + k\lambda(n)} = m \cdot \bigl(m^{\lambda(n)}\bigr)^k \equiv m \cdot 1^k \equiv m \pmod{n}$$
> - **General case (all $m \in \mathbb{Z}/n\mathbb{Z}$, including $p \mid m$ or $q \mid m$):** Because $(p - 1) \mid \lambda(n)$ and $(q - 1) \mid \lambda(n)$, write $ed - 1 = h(p - 1)$ for some $h \ge 0$. Modulo $p$:
>   - If $p \mid m$, then $m \equiv 0 \pmod{p} \implies m^{ed} \equiv 0 \equiv m \pmod{p}$.
>   - If $p \nmid m$, Fermat's Little Theorem (Post 06) gives $m^{p - 1} \equiv 1 \pmod{p}$, so:
>     $$m^{ed} = m \cdot (m^{p - 1})^h \equiv m \cdot 1^h \equiv m \pmod{p}$$
>   Symmetrically, $m^{ed} \equiv m \pmod{q}$ holds for all $m$. Since $\gcd(p, q) = 1$, CRT uniqueness (Post 07A) forces:
>   $$m^{ed} \equiv m \pmod{pq} \qquad \forall m \in \{0, \dots, n - 1\}$$

---

## 3. Fast Decryption with the Chinese Remainder Theorem

Instead of exponentiating modulo full-width $n$, RSA-CRT exploits $\mathbb{Z}/pq\mathbb{Z} \cong \mathbb{Z}/p\mathbb{Z} \times \mathbb{Z}/q\mathbb{Z}$ (Post 07A) by precomputing:

$$d_p = d \bmod (p - 1), \qquad d_q = d \bmod (q - 1), \qquad q_{\text{inv}} \equiv q^{-1} \pmod{p}$$

Decryption computes $m_1 = c^{d_p} \bmod p$ and $m_2 = c^{d_q} \bmod q$ (~**4x faster** because both modulus and exponent are half the bit width), then recombines via Garner's formula:

$$h = q_{\text{inv}}(m_1 - m_2) \bmod p, \qquad m = m_2 + hq$$

> [!THEOREM] Theorem 2: Correctness of RSA-CRT
> The output $m = m_2 + hq$ satisfies $0 \le m < pq$ and $m \equiv c^d \pmod{pq}$.

> [!PROOF] Proof
> 1. **Exponent reduction modulo $p$ and $q$:** Write $d = k_p(p - 1) + d_p$. If $p \mid c$, then $c^d \equiv 0 \equiv c^{d_p} \pmod{p}$ (note $d_p \neq 0$ since $\gcd(e, \lambda(n)) = 1$ and $e \ge 1$ prevents $(p-1) \mid d$ unless $e=1$); if $p \nmid c$, Fermat's Little Theorem gives $c^d = (c^{p-1})^{k_p} c^{d_p} \equiv c^{d_p} = m_1 \pmod{p}$. Similarly, $c^d \equiv m_2 \pmod{q}$.
> 2. **Garner recombination:**
>    - Modulo $q$: $m = m_2 + hq \equiv m_2 \pmod{q}$.
>    - Modulo $p$: Since $q_{\text{inv}} q \equiv 1 \pmod{p}$ and $h \equiv q_{\text{inv}}(m_1 - m_2) \pmod{p}$,
>      $$m = m_2 + hq \equiv m_2 + q_{\text{inv}} q (m_1 - m_2) \equiv m_2 + (m_1 - m_2) = m_1 \pmod{p}$$
> 3. **Range & CRT uniqueness:** Since $0 \le h \le p - 1$ and $0 \le m_2 \le q - 1$, $0 \le m_2 + hq \le (q - 1) + (p - 1)q = pq - 1 < pq$. By CRT uniqueness (Post 07A), $m \equiv c^d \pmod{pq}$.

---

## 4. Practical Security Notes

Mathematical correctness is only half of cryptography—unpadded **textbook RSA** is insecure in practice:

### 1. Malleability & Determinism

$m_1^e m_2^e \equiv (m_1 m_2)^e \pmod{n}$ allows attackers to forge ciphertext products, equal plaintexts leak equality, and small public exponents fall to Håstad's broadcast attack via CRT (Post 07A).

### 2. Bellcore Fault Attack

> [!THEOREM] Fault Attack Factorization
> If an RSA-CRT computation suffers a fault yielding $m'_1 \not\equiv m_1 \pmod{p}$ while $m'_2 \equiv m_2 \pmod{q}$, then the faulty output $m'$ leaks the prime factor $q = \gcd(m' - m, n)$ (symmetrically $p$ if $m_2$ is faulted).

> [!PROOF] Proof
> Because $m' \equiv m_2 \equiv m \pmod{q}$ and $m' \not\equiv m \pmod{p}$, we have $q \mid (m' - m)$ and $p \nmid (m' - m)$. Since the only positive divisors of $n = pq$ are $1, p, q, pq$, $\gcd(m' - m, n) = q$.

Production systems therefore pair the RSA trapdoor with **RSA-OAEP** (encryption), **RSA-PSS** (signatures), constant-time modular exponentiation, and output verification or input blinding.

```python
from math import lcm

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
        raise ValueError("inverse does not exist")
    return x % m

def rsa_crt_decrypt(c: int, p: int, q: int, d: int) -> int:
    dp, dq = d % (p - 1), d % (q - 1)
    q_inv = modinv(q, p)
    m1, m2 = pow(c, dp, p), pow(c, dq, q)
    h = (q_inv * (m1 - m2)) % p
    return m2 + h * q

# Tiny demonstration (p = 61, q = 53): even non-coprime messages decrypt cleanly
p, q, e = 61, 53, 17
n = p * q
d = modinv(e, lcm(p - 1, q - 1))
msg = 61 * 2
cipher = pow(msg, e, n)
assert rsa_crt_decrypt(cipher, p, q, d) == msg
```

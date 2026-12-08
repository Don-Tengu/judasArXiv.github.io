---
title: "RSA Cryptosystem"
type: note
updated: 2026-12-04
sources: []
---

# RSA Cryptosystem

**RSA** (Rivest–Shamir–Adleman, 1977) is an asymmetric cryptosystem for public-key encryption and digital signatures whose security rests on the presumed difficulty of factoring large semiprimes $n = pq$ and computing $e$-th roots modulo $n$ (the RSA problem).

## Key Generation

1. Sample two distinct large primes $p$ and $q$ of roughly equal bit length (typically using probabilistic primality tests rooted in [[fermats-little-theorem]], such as Miller–Rabin).
2. Compute the modulus $n = pq$ (its bit length is the key size, e.g., $2048$ or $3072$ bits).
3. Compute [[carmichaels-totient-function]] $\lambda(n) = \operatorname{lcm}(p - 1, q - 1)$ (classical textbook RSA instead uses Euler's totient $\varphi(n) = (p - 1)(q - 1)$ from [[eulers-theorem]]; since $\lambda(n) \mid \varphi(n)$, solving modulo $\lambda(n)$ can yield a smaller private exponent).
4. Choose a public exponent $e$ with $1 < e < \lambda(n)$ and $\gcd(e, \lambda(n)) = 1$ (commonly $e = 65537$).
5. Compute the private exponent $d \equiv e^{-1} \pmod{\lambda(n)}$ using the [[extended-euclidean-algorithm]].

The **public key** is $(n, e)$ and the **private key** is $(n, d)$ (often stored alongside CRT parameters $(p, q, d_p, d_q, q_{\text{inv}})$).

## Encryption & Decryption

For a message $m \in \{0, \dots, n - 1\}$:

- **Encryption:** $c \equiv m^e \pmod{n}$
- **Decryption:** $m \equiv c^d \pmod{n}$

## Correctness Proofs

Given $ed = 1 + k\lambda(n)$ (or $1 + k\varphi(n)$), we must show $(m^e)^d \equiv m \pmod{n}$ for **all** $0 \le m < n$:

- **Coprime case:** When $\gcd(m, n) = 1$, [[carmichaels-totient-function]] (or [[eulers-theorem]]) gives $m^{\lambda(n)} \equiv 1 \pmod{n}$, so:

$$
m^{ed} = m^{1 + k\lambda(n)} = m \cdot (m^{\lambda(n)})^k \equiv m \cdot 1^k \equiv m \pmod{n}
$$

- **General case ($m \in \mathbb{Z}_n$):** Because $(p - 1) \mid \lambda(n)$ and $(q - 1) \mid \lambda(n)$, we can write $ed - 1 = h(p - 1)$ for some integer $h$. If $p \mid m$, then $m^{ed} \equiv 0 \equiv m \pmod{p}$; if $p \nmid m$, [[fermats-little-theorem]] gives $m^{p - 1} \equiv 1 \pmod{p}$, so $m^{ed} = m \cdot (m^{p - 1})^h \equiv m \pmod{p}$. The exact same argument gives $m^{ed} \equiv m \pmod{q}$, and since $\gcd(p, q) = 1$, the [[chinese-remainder-theorem]] guarantees $m^{ed} \equiv m \pmod{pq}$ for every $m$.

## Fast Decryption with the Chinese Remainder Theorem

Rather than computing $c^d \bmod n$ directly, RSA-CRT precomputes:

$$
d_p = d \bmod (p - 1), \qquad d_q = d \bmod (q - 1), \qquad q_{\text{inv}} \equiv q^{-1} \pmod{p}
$$

using the [[extended-euclidean-algorithm]]. Decryption computes $m_1 = c^{d_p} \bmod p$ and $m_2 = c^{d_q} \bmod q$ (~4× faster overall because both the modulus and exponent are half the bit width) and recombines them via the [[chinese-remainder-theorem]]:

$$
h = q_{\text{inv}}(m_1 - m_2) \bmod p, \qquad m = m_2 + hq
$$

## Practical Security Notes

- **Textbook RSA is insecure:** Unpadded deterministic encryption is [[homomorphism|homomorphically]] malleable ($m_1^e m_2^e \equiv (m_1 m_2)^e \pmod{n}$), leaks equality of plaintexts, and enables low-exponent attacks (such as Håstad's broadcast attack using the [[chinese-remainder-theorem]]). Production systems use **RSA-OAEP** for encryption and **RSA-PSS** for signatures.
- **Side-channel & fault hardening:** Modular exponentiation must run in constant time, and RSA-CRT implementations verify outputs or blind inputs to prevent Bellcore fault attacks that leak $p = \gcd(m' - m, n)$.

## References
- [RSA cryptosystem — Wikipedia](https://en.wikipedia.org/wiki/RSA_cryptosystem)

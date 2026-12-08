---
title: "Homomorphism"
type: note
updated: 2026-12-05
sources: []
---

# Homomorphism

A **homomorphism** is a structure-preserving map between two [[algebraic-structure|algebraic structures]] of the same type (having operations with the same arities).

## Definition

Let $\mathcal{A} = (A, \{f_i^A\}_{i \in I})$ and $\mathcal{B} = (B, \{f_i^B\}_{i \in I})$ be two [[algebraic-structure|algebraic structures]] of the same signature (same index set $I$ and arities $n_i \in \mathbb{Z}_{\ge 0}$). A function $\phi : A \to B$ is a **homomorphism** if for every $i \in I$ and all $a_1, \dots, a_{n_i} \in A$:

$$
\phi\bigl(f_i^A(a_1, \dots, a_{n_i})\bigr) = f_i^B\bigl(\phi(a_1), \dots, \phi(a_{n_i})\bigr)
$$

In particular:

- **For $0$-ary constants ($n_i = 0$):** $\phi(c^A) = c^B$.
- **For unary operations ($n_i = 1$):** $\phi(f^A(a)) = f^B(\phi(a))$.
- **For binary operations ($n_i = 2$, e.g., $(A, \star) \to (B, \diamond)$):** $\phi(x \star y) = \phi(x) \diamond \phi(y)$ for all $x, y \in A$.

## Examples

- **Exponential map $\exp : (\mathbb{R}, +) \to (\mathbb{R}_{>0}, \cdot)$:** Defined by $\phi(x) = e^x$, since $e^{x + y} = e^x \cdot e^y$ (turns addition into multiplication).
- **Natural logarithm $\ln : (\mathbb{R}_{>0}, \cdot) \to (\mathbb{R}, +)$:** Since $\ln(xy) = \ln(x) + \ln(y)$ (turns multiplication into addition).
- **Modulo reduction $\phi : (\mathbb{Z}, +) \to (\mathbb{Z}/n\mathbb{Z}, +)$ ([[integers-modulo-n]]):** Defined by $\phi(x) = x \bmod n$, since $(x + y) \bmod n \equiv (x \bmod n) + (y \bmod n) \pmod{n}$ (by [[modulo-operation]]).
- **Doubling map $\phi : (\mathbb{Z}, +) \to (\mathbb{Z}, +)$:** Defined by $\phi(x) = 2x$, since $2(x + y) = 2x + 2y$.

---
title: "Monoid Homomorphism"
type: note
updated: 2026-12-05
sources: []
---

# Monoid Homomorphism

A **monoid homomorphism** is a [[homomorphism]] between two [[monoid|monoids]] that preserves both the binary operation and the identity element.

## Definition

Let $(M, \cdot, e_M)$ and $(N, \star, e_N)$ be two [[monoid|monoids]]. A map $\phi : M \to N$ is a **monoid homomorphism** if:

1. $\phi(x \cdot y) = \phi(x) \star \phi(y)$ for all $x, y \in M$.
2. $\phi(e_M) = e_N$.

Because a monoid does not necessarily have inverses or cancellation, preserving the identity $\phi(e_M) = e_N$ does **not** follow from condition 1 and must be required explicitly. For example, $f : (\mathbb{Z}, \cdot, 1) \to (\mathbb{Z}, \cdot, 1)$ defined by $f(x) = 0$ satisfies $f(xy) = 0 = f(x)f(y)$, yet $f(1) = 0 \neq 1$.

## Examples

- **String length $\operatorname{len} : (\Sigma^*, \mathbin{\Vert}, \varepsilon) \to (\mathbb{N}, +, 0)$:** Satisfies $\operatorname{len}(s \mathbin{\Vert} t) = \operatorname{len}(s) + \operatorname{len}(t)$ and $\operatorname{len}(\varepsilon) = 0$.
- **Doubling on non-negative integers $\phi : (\mathbb{N}, +, 0) \to (\mathbb{N}, +, 0)$:** Defined by $\phi(x) = 2x$, since $2(x + y) = 2x + 2y$ and $\phi(0) = 0$.
- **Modulo reduction $\phi : (\mathbb{N}, \cdot, 1) \to (\mathbb{Z}/n\mathbb{Z}, \cdot, 1)$ ([[integers-modulo-n]]):** Defined by $\phi(x) = x \bmod n$, preserving multiplication ([[modulo-operation]]) and $1 \bmod n = 1$ (for $n \ge 2$).

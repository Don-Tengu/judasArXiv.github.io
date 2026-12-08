---
title: "Group Isomorphism"
type: note
updated: 2026-12-05
sources: []
---

# Group Isomorphism

A **group isomorphism** is a bijective [[group-homomorphism]] (equivalently, a [[group-homomorphism]] that is also an [[isomorphism]]). Two [[group|groups]] $G$ and $H$ are **isomorphic**, written $G \cong H$, when a group isomorphism exists between them.

## Definition

A map $\phi : G \to H$ between two [[group|groups]] $(G, \cdot, e_G)$ and $(H, \star, e_H)$ is a **group isomorphism** if:

1. $\phi$ is a [[group-homomorphism]] ($\phi(x \cdot y) = \phi(x) \star \phi(y)$ for all $x, y \in G$).
2. $\phi$ is a **bijection** (both injective and surjective).

## Inverse is a Group Homomorphism (Proof)

By the general [[isomorphism]] property, $\phi$ is a group isomorphism if and only if it has a two-sided inverse function $\phi^{-1} : H \to G$ that is also a [[group-homomorphism]]. Indeed, for any $u, v \in H$ with $u = \phi(x)$ and $v = \phi(y)$:

$$
\phi(x \cdot y) = u \star v \implies \phi^{-1}(u \star v) = x \cdot y = \phi^{-1}(u) \cdot \phi^{-1}(v)
$$

so $\phi^{-1}$ preserves the group operation (and therefore also the identity and inverses).

## Examples

- **Real addition and positive real multiplication $(\mathbb{R}, +, 0) \cong (\mathbb{R}_{>0}, \cdot, 1)$:** $\phi(x) = e^x$ is a bijection with inverse $\ln(u)$ satisfying $e^{x + y} = e^x e^y$.
- **Integers and even integers $(\mathbb{Z}, +, 0) \cong (2\mathbb{Z}, +, 0)$:** $\phi(x) = 2x$ is a bijection with inverse $u \mapsto u/2$ satisfying $2(x + y) = 2x + 2y$.
- **Non-example ($\phi : (\mathbb{Z}, +, 0) \to (\mathbb{Z}/n\mathbb{Z}, +, 0)$, $\phi(x) = x \bmod n$, [[integers-modulo-n]]):** A surjective [[group-homomorphism]], not a group isomorphism, because $\phi(0) = \phi(n) = 0$ (not injective).

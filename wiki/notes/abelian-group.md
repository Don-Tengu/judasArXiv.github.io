---
title: "Abelian Group"
type: note
updated: 2026-12-04
sources: []
---

# Abelian Group

An **abelian group** (also called a **commutative group**, named after Niels Henrik Abel) is a [[group]] whose binary operation is **commutative**.

## Definition

An **abelian group** is an [[algebraic-structure]] $(G, +, 0)$ (commonly written with $+$ for the operation, $0$ for the identity, and $-a$ for the inverse of $a$) satisfying:

1. **Closure:** $\forall a, b \in G,\; a + b \in G$.
2. **Associativity:** $\forall a, b, c \in G,\; (a + b) + c = a + (b + c)$.
3. **Identity:** $\exists 0 \in G$ such that $\forall a \in G,\; 0 + a = a + 0 = a$.
4. **Inverses:** $\forall a \in G,\; \exists (-a) \in G$ such that $a + (-a) = (-a) + a = 0$.
5. **Commutativity:** $\forall a, b \in G,\; a + b = b + a$.

## Examples

- **Integers under addition $(\mathbb{Z}, +, 0)$:** Commutative because $a + b = b + a$, with identity $0$ and inverse $-a$.
- **Real numbers under addition $(\mathbb{R}, +, 0)$:** Commutative under addition, with identity $0$ and inverse $-a$.
- **Non-zero rational numbers under multiplication $(\mathbb{Q} \setminus \{0\}, \cdot, 1)$:** Commutative because $a \cdot b = b \cdot a$, with identity $1$ and inverse $1/a$.
- **Clock arithmetic modulo $n$, $(\mathbb{Z}/n\mathbb{Z}, +, 0)$ ([[integers-modulo-n]]):** Addition modulo $n$ is commutative ($a + b \equiv b + a \pmod{n}$), with identity $0$ and inverse $(n - a) \bmod n$.
- **2D coordinate pairs under addition $(\mathbb{R}^2, +, (0, 0))$:** Adding $(x_1, y_1) + (x_2, y_2) = (x_1 + x_2, y_1 + y_2)$ is commutative, with identity $(0, 0)$ and inverse $(-x, -y)$.

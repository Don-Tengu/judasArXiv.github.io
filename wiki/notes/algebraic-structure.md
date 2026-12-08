---
title: "Algebraic Structure"
type: note
updated: 2026-12-04
sources: []
---

# Algebraic Structure

An **algebraic structure** is a non-empty set $S$ (the **underlying set**) equipped with one or more operations on $S$ that follow a given set of rules (axioms).

## Definition

Formally, an algebraic structure is a tuple

$$
\mathcal{A} = \bigl(S,\; \{f_i\}_{i \in I}\bigr)
$$

where $S \neq \emptyset$ and each $f_i : S^{n_i} \to S$ is an $n_i$-ary operation ($n_i \in \mathbb{Z}_{\ge 0}$) satisfying specified axioms:

- **$0$-ary operation ($n_i = 0$):** Selects a fixed constant $c \in S$ (such as $0$ or $1$).
- **$1$-ary (unary) operation ($n_i = 1$):** Maps one element to another, $S \to S$ (such as negation $a \mapsto -a$).
- **$2$-ary (binary) operation ($n_i = 2$):** Combines two elements, $S \times S \to S$ (such as $+$ or $\cdot$).

Because every operation outputs an element of $S$, **closure** holds automatically: applying any operation to elements of $S$ stays inside $S$.

## Examples

- **Integers with addition $(\mathbb{Z}, +, 0)$:** The set of integers $\mathbb{Z}$ with the binary operation $+$ and the fixed constant $0$.
- **Integers with addition and multiplication $(\mathbb{Z}, +, \cdot, 0, 1)$:** The set $\mathbb{Z}$ with two binary operations ($+, \cdot$) and two constants ($0, 1$).
- **Real numbers with negation $(\mathbb{R}, -)$:** The set of real numbers $\mathbb{R}$ with the unary operation $x \mapsto -x$.

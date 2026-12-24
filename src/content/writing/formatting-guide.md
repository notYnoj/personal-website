---
title: "Formatting guide"
description: "Everything a post can contain, for copying. This stays a draft, so it never goes live."
date: 2026-12-22
status: sent
draft: true
---

Posts are plain Markdown files. You get **bold**, *italics*, [links](https://www.alignmentforum.org), `inline code` and footnotes.[^1]

## Math

Inline math uses single dollar signs, like $\nabla_\theta \mathcal{L}$. Put it between double dollar signs for its own line:

$$
\theta_{t+1} = \theta_t - \eta \, \nabla_\theta \mathcal{L}(\theta_t)
$$

## Code

```cpp
auto loss = softmax_cross_entropy(logits, labels);
loss->backward();  // topo-sort, replay backward kernels in reverse
opt.step();
```

## Quotes and lists

> Use a quote block for a claim you're about to argue with.

- Lists work the way you'd expect
- Keep items short

1. Numbered lists too
2. For steps that happen in order

## Tables

| Model | Parameters | Reserved accuracy |
|---|---:|---:|
| Original | 55,930 | 90.49% |
| Compressed | 39,980 | 90.20% |

[^1]: Footnotes collect at the bottom, with a link back to where you were.

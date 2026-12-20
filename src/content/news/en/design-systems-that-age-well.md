---
key: "design-systems"
title: "Design systems that age well"
date: 2026-10-14
category: "Design"
excerpt: "Five lessons from maintaining the same component library for four years — and why boring tokens win."
image: "/images/news-1.webp"
alt: "A person typing on a laptop at an outdoor wooden table"
---

Four years ago we shipped the first version of a design system for a payments client. It has since powered three products, two rebrands and more than 200 screens. Most of what we were proud of at launch is gone. What survived was plainer than we expected, and it taught us five things.

## Name things after intent, not appearance

`color-surface-raised` survives a rebrand. `grey-200` does not. Every token we named after its role still exists today. Most of the ones named after how they looked have been renamed at least once, and each rename meant a week of pull requests across three codebases.

The test we use now is simple: if the brand turned purple tomorrow, would this name become a lie? If so, it needs another name.

## Document the "why", not just the "what"

Our first documentation listed every prop of every component. Almost nobody read it, because the code editor already showed the same thing.

The pages people do open are the ones that settle an argument. When should this be a dialog, and when should it be a page? Why is there no small version of the primary button? A component page that explains *when not to use* a pattern saves more time than any prop table.

> If a question comes up twice in a design review, the answer belongs in the documentation.

## Treat accessibility as a feature of the system

Contrast, focus states and motion preferences belong in the tokens and base components, so every team gets them without asking. We learned this the slow way. In the first year each product fixed its own focus rings, and we ended up with four different ones.

Now a colour pair can't enter the system until it passes the contrast check, and every animated component ships with its reduced-motion version. Nobody has to remember to do it.

## Delete as often as you add

A system that only grows ends up as a catalogue. Twice a year we list every component with the number of screens that use it. Anything used on fewer than three goes back to the product that needed it, where it can live as ordinary code.

The first clean-up removed 31 components. We braced for complaints and got one, about an icon.

## Make upgrading boring

The best release we ever shipped was one nobody noticed. Breaking changes come with a script that updates the code, old names keep working for two versions, and the changelog says what to do before it says what changed.

It isn't glamorous work. But teams that trust the next upgrade stay current, and a system everyone keeps up to date is one that gets to have a fifth birthday.

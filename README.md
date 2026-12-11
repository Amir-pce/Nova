# NOVA X

A product launch page for a fictional smartwatch, built the way hardware pages are built:
one scroll, one product, every section earning the next.

**[Live demo](https://amir-pce.github.io/Nova/)**

## The sections

> Wearable technology evolves into a life companion.
> Precision sculpted from light, titanium, and intelligence.
> A complete intelligence system, miniaturized.
> **Six systems. One seamless experience.**
> Adapts before you ask.
> Explore the surfaces.

A hardware page has a specific job: make an object feel inevitable before the price
appears. The order above is that argument — what it is, what it is made of, what is
inside, how it behaves, then the finishes.

## How it is put together

```
js/
  scroll.js      scroll position drives the section states
  animation.js   entrance and transition timing
  cursor.js      contextual cursor
  app.js         wiring
```

Scroll handling is kept in its own file rather than scattered through the animation code,
so the timing of what happens is separate from when it is triggered. That separation is
what makes a scroll-driven page adjustable instead of a pile of magic numbers.

## Built with

HTML · CSS · JavaScript

Static. Open `index.html`.

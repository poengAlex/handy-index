<template>
  <q-list
    :class="[
      'h-list',
      {
        'h-list--separated': separated,
        'h-list--titled': !!(title || hint),
        'h-list--hinted': !!hint
      }
    ]"
  >
    <div v-if="title" class="text-h5 h-list__title">{{ title }}</div>
    <p v-if="hint" class="text-body-sm h-list__hint">{{ hint }}</p>
    <slot />
  </q-list>
</template>

<script setup lang="ts">
// The grouped-list card (Cards → Card rules, row-list form). Default: one
// card, rows hairline-divided. `separated`: each row on its own card with a
// gap. Holds HListRow children. Title follows the same h5 rule as InfoCard.
//
// A titled list IS the card (design.md 6.5): the heading and its one-line
// `hint` sit inside it at the rows' 24px inset, so the hairlines line up with
// the text and a row's hover tint reaches the card's sides. Don't put an
// HList inside a section card and pull its rows flush: the hairlines then
// start 24px in from the text, and the list's own corners round the first
// row's tint. The last row takes 24px under its text, as far from the card's
// bottom as the heading is from its top, and still meets the card's bottom
// edge, so its tint takes the card's corners there (S, 2026-11-20).
withDefaults(
  defineProps<{ title?: string; hint?: string; separated?: boolean }>(),
  {
    title: "",
    hint: "",
    separated: false
  }
);
</script>

<style scoped lang="scss">
.h-list {
  width: 100%;
  padding: 0;
  background: var(--color-bg-card);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

// title follows the InfoCard rule — h5, 24px inset, 16px beneath
.h-list__title {
  padding: var(--card-inset) var(--card-inset) var(--space-sm);
  color: var(--color-text-primary);
}

// the heading's line: 8px under the heading, 8px above the first row
.h-list--hinted .h-list__title {
  padding-bottom: var(--space-xs);
}

.h-list__hint {
  margin: 0;
  padding: 0 var(--card-inset) var(--space-xs);
  color: var(--color-text-secondary);
}

// a hint without a title still starts at the card's inset
.h-list__hint:first-child {
  padding-top: var(--card-inset);
}

// a titled list: the last row's text sits 24px from the card's bottom, like
// the heading from its top. The row takes the room itself, so its hover tint
// still reaches the edge. Only a row directly in the list: where an app wraps
// each row, every one of them is a last child.
.h-list--titled:not(.h-list--separated) > :deep(.h-list-row:last-child) {
  padding-bottom: var(--card-inset);
}

// inset hairline between adjacent rows — aligned to the 24px content margin,
// never full-bleed, so it can't cross the card's rounded corners (matches the
// InfoCard divider). Drawn on the lower row's top edge.
.h-list :deep(.h-list-row + .h-list-row)::before {
  content: "";
  position: absolute;
  top: 0;
  left: var(--card-inset);
  right: var(--card-inset);
  height: 1px;
  background: var(--color-stroke-subtle);
}

// separated: no card on the list itself — each row becomes its own card,
// stacked with a gap, and the dividers go away
.h-list--separated {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  background: transparent;
  border-radius: 0;
  overflow: visible;
}

.h-list--separated :deep(.h-list-row) {
  min-height: 56px;
  background: var(--color-bg-card);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.h-list--separated :deep(.h-list-row + .h-list-row)::before {
  display: none;
}

// A separated row is its own card, so it hovers like a card that goes
// somewhere (design.md 6.5, Card and Navigation tile), the same as HNavCard
// beside it: a lift on light, a hairline on dark, and no row tint. Grouped
// rows keep the tint. Only where a pointer really hovers (see HListRow).
.h-list--separated :deep(.h-list-row.q-item--clickable) {
  transition: box-shadow 180ms ease;
}

@media (hover: hover) {
  .h-list--separated :deep(.h-list-row.q-item--clickable:hover) {
    background-image: none;
    box-shadow: var(--shadow-md);
  }
}
</style>

<style lang="scss">
// Shadows don't read on dark: there the hover is a hairline, as on HNavCard.
@media (hover: hover) {
  [data-theme="dark"] .h-list--separated .h-list-row.q-item--clickable:hover,
  .section-dark .h-list--separated .h-list-row.q-item--clickable:hover {
    box-shadow: inset 0 0 0 1px var(--color-stroke-default);
  }
}
</style>

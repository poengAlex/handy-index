<template>
  <div class="h-info">
    <div v-if="title || $slots.action" class="h-info__head">
      <div v-if="title" class="h-info__title text-h5">{{ title }}</div>
      <div v-if="$slots.action" class="h-info__action">
        <slot name="action" />
      </div>
    </div>
    <slot />
    <dl class="h-info__list">
      <div v-for="(item, i) in items" :key="item.label" class="h-info__row">
        <dt>
          <span class="h-info__label">
            <span class="text-body-sm">{{ item.label }}</span>
            <HModeBadge v-if="item.mode" :mode="item.mode" compact />
          </span>
          <span v-if="item.note" class="text-caption h-info__note">{{
            item.note
          }}</span>
        </dt>
        <dd class="text-body-compact">
          <!-- still reading it: a shimmering bar, never the dash (6.6) -->
          <HSkeleton v-if="item.loading" :width="i % 2 ? 48 : 72" />
          <span
            v-else-if="!isBlank(item.value)"
            :class="{ 'h-info__value--highlight': item.highlight }"
            >{{ item.value
            }}<q-tooltip
              v-if="item.tooltip"
              class="h-info__tooltip"
              max-width="min(90vw, 420px)"
              >{{ item.tooltip }}</q-tooltip
            ></span
          >
          <span
            v-if="!item.loading && item.bool !== undefined"
            :class="['h-info__pill', `h-info__pill--${boolTone(item)}`]"
            >{{ boolLabel(item) }}</span
          >
          <span
            v-else-if="!item.loading && item.badge"
            :class="[
              'h-info__pill',
              `h-info__pill--${item.badgeColor ?? 'primary'}`
            ]"
            >{{ item.badge }}</span
          >
          <span v-if="isEmpty(item)" class="h-info__empty">—</span>
        </dd>
      </div>
    </dl>
  </div>
</template>

<script setup lang="ts">
// The info card (design.md 6.5): a plain card of key/value rows for device
// data. Label = secondary small, value = body-compact. Hairline dividers
// only because rows are dense.
// A value still being read (`loading`) is a shimmering bar; the dash is
// only for a value that isn't available (design.md 6.6, Skeletons).
// Booleans render as state pills, never raw true/false: on-and-good =
// positive, on-and-bad (error flag) = negative, off = muted. Highlighted
// values use the success text token. The mode field marks a row that is only there
// because Expert or developer mode is on, with the compact mode badge after its
// label, for a card where the other rows are everyone's. Slot above the list
// hosts gauges; the "action" slot puts one icon-only control on the title row's right edge
// (refresh and friends) — it never grows the row, so a card with an action
// lines up with one without.
import HModeBadge from "./HModeBadge.vue";
import HSkeleton from "./HSkeleton.vue";
import { kitLabel } from "./labels";

export interface InfoItem {
  label: string;
  value?: string;
  note?: string;
  /** hover/long-press reveal for the untruncated form of a long value */
  tooltip?: string;
  highlight?: boolean;
  badge?: string;
  badgeColor?: "primary" | "positive" | "negative" | "warning" | "muted";
  bool?: boolean;
  trueLabel?: string;
  falseLabel?: string;
  /** the true state is a problem (e.g. "Charger fault") */
  error?: boolean;
  /** only there because a mode is on: the mode badge after the label */
  mode?: "expert" | "debug";
  /** still being read: a shimmering bar in the value's place (design.md 6.6) */
  loading?: boolean;
}

withDefaults(defineProps<{ title?: string; items: InfoItem[] }>(), {
  title: ""
});

function boolLabel(item: InfoItem): string {
  return item.bool
    ? (item.trueLabel ?? kitLabel("yes"))
    : (item.falseLabel ?? kitLabel("no"));
}

// a row with nothing to show reads as an em dash (design.md 6.5), never a
// blank cell that looks like a value failed to load
function isBlank(value: string | null | undefined): boolean {
  return value == null || value.trim() === "";
}

function isEmpty(item: InfoItem): boolean {
  return (
    !item.loading &&
    isBlank(item.value) &&
    item.bool === undefined &&
    !item.badge
  );
}

function boolTone(item: InfoItem): string {
  if (!item.bool) return "muted";
  return item.error ? "negative" : "positive";
}
</script>

<style scoped lang="scss">
.h-info {
  background: var(--color-bg-card);
  border-radius: var(--radius-lg);
  padding: var(--card-inset);
}

.h-info__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  margin-bottom: var(--space-sm);
}

// the action hugs the card's corner: pulled out by its own padding so the
// icon sits on the card's inner margin, and zero-height so it can't push
// the title row taller than the text
.h-info__action {
  display: flex;
  align-items: center;
  height: 0;
  margin-right: calc(var(--space-xs) * -1);
}

.h-info__list {
  margin: 0;
}

.h-info__row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-sm);
  padding-block: 10px;

  & + & {
    border-top: 1px solid var(--color-stroke-subtle);
  }

  dt {
    color: var(--color-text-secondary);
    display: flex;
    flex-direction: column;
  }

  dd {
    margin: 0;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: var(--space-xs);
    text-align: right;
  }
}

.h-info__label {
  display: flex;
  align-items: center;
  gap: var(--space-2xs);
}

.h-info__note {
  color: var(--color-text-tertiary);
}

.h-info__empty {
  color: var(--color-text-tertiary);
}

.h-info__value--highlight {
  color: var(--color-text-success);
}

// long identifiers (hashes, uids) tooltip their full form; monospace wrap
:global(.h-info__tooltip) {
  font-family: var(--font-mono);
  word-break: break-all;
}

.h-info__pill {
  display: inline-flex;
  align-items: center;
  padding: 2px 10px;
  border-radius: var(--radius-full);
  font-size: var(--text-caption-size);
  font-weight: 600;
  line-height: 144%;
}

.h-info__pill--primary {
  background: var(--color-action-primary);
  color: var(--color-text-on-fill);
}

.h-info__pill--positive {
  background: var(--color-feedback-positive);
  color: var(--color-text-on-fill);
}

.h-info__pill--negative {
  background: var(--color-feedback-negative);
  color: var(--color-text-on-fill);
}

.h-info__pill--warning {
  background: var(--color-feedback-warning);
  color: var(--color-text-on-warning);
}

.h-info__pill--muted {
  background: var(--color-bg-page-alt);
  color: var(--color-text-secondary);
}
</style>

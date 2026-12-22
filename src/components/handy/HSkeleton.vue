<template>
  <span
    :class="['h-skeleton', `h-skeleton--${shape}`]"
    :style="style"
    aria-hidden="true"
  />
</template>

<script setup lang="ts">
// One skeleton shape (design.md 6.6, Skeletons): a grey stand-in for an
// icon, a line of text or a picture while the content loads, laid out as the
// content will be, with the shimmer passing over it. The owner's pick on
// brand-ux /test/skeletons: C, shapes with the shimmer, for lists, grids and
// cards of values.
//
// - line: one line of text. It is as tall as the line it stands in for (1lh,
//   the text around it, or a type class on the shape itself), with a bar
//   half that height in its middle, so the row it sits in keeps its height.
// - block: a picture or a panel. Give it a height or a ratio ("16 / 9").
// - circle: an icon or an avatar, `width` across (24px by default).
//
// The fill is the surface's chip fill (--h-chip-bg), so a shape never blends
// into what it sits on: Soft Gray on a card, card white on a Soft Gray band,
// 10% white on dark. The shimmer is a faint band of ink passing over it. It
// is decoration, so it holds still under reduced motion (5.6), and the shape
// is aria-hidden: the container that is loading says so (aria-busy).
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    shape?: "line" | "block" | "circle";
    /** px for a number, any CSS length otherwise. 100% by default. */
    width?: number | string;
    /** A block's height, or a line's own line box. */
    height?: number | string;
    /** A block's aspect ratio ("16 / 9"), in place of a height. */
    ratio?: string;
  }>(),
  { shape: "line", ratio: "" }
);

const px = (v: number | string | undefined): string | undefined =>
  typeof v === "number" ? `${v}px` : v;

const style = computed(() => {
  const s: Record<string, string> = {};
  const width = px(props.width);
  const height = px(props.height);
  if (props.shape === "circle") {
    s["--h-skeleton-width"] = width ?? height ?? "24px";
    return s;
  }
  if (width) s["--h-skeleton-width"] = width;
  if (height) s["--h-skeleton-height"] = height;
  if (props.ratio && props.shape === "block") {
    s["--h-skeleton-ratio"] = props.ratio;
    if (!height) s["--h-skeleton-height"] = "auto";
  }
  return s;
});
</script>

<style scoped lang="scss">
// the fill and the shimmer, on the shape itself or on a line's bar
@mixin shimmer {
  background-color: var(--h-chip-bg);
  background-image: linear-gradient(
    90deg,
    transparent 25%,
    var(--h-skeleton-sheen) 37%,
    transparent 63%
  );
  background-size: 220% 100%;
  animation: h-skeleton-shimmer 1.4s ease infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
}

.h-skeleton {
  // declared here, so it follows the theme of the island the shape is in
  --h-skeleton-sheen: color-mix(
    in srgb,
    var(--color-text-primary) 8%,
    transparent
  );

  display: block;
  flex: none;
  box-sizing: border-box;
  width: var(--h-skeleton-width, 100%);
  max-width: 100%;
}

.h-skeleton--line {
  display: flex;
  align-items: center;
  height: var(--h-skeleton-height, 1lh);

  &::before {
    content: "";
    width: 100%;
    height: 50%;
    border-radius: var(--radius-xs);

    @include shimmer;
  }
}

.h-skeleton--block {
  height: var(--h-skeleton-height, 48px);
  aspect-ratio: var(--h-skeleton-ratio, auto);
  border-radius: var(--radius-sm);

  @include shimmer;
}

.h-skeleton--circle {
  height: var(--h-skeleton-width);
  border-radius: 50%;

  @include shimmer;
}

@keyframes h-skeleton-shimmer {
  from {
    background-position: 220% 0;
  }

  to {
    background-position: -220% 0;
  }
}
</style>

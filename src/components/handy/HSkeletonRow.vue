<template>
  <HListRow
    label=""
    :clickable="false"
    class="h-skeleton-row"
    aria-hidden="true"
  >
    <template v-if="icon" #leading>
      <HSkeleton shape="circle" :width="24" />
    </template>
    <template #label>
      <HSkeleton class="text-body-compact" :width="labelWidth" />
    </template>
    <template v-if="caption" #caption>
      <HSkeleton :width="captionWidth" />
    </template>
  </HListRow>
</template>

<script setup lang="ts">
// A list row while it loads (design.md 6.6, Skeletons): HListRow itself,
// with a shape for its icon and a shimmering bar for its label and caption,
// so it is as tall as the row that replaces it (65px with a one-line
// caption, 52px without) and HList draws its hairlines as for any row. Give
// the bars different lengths down a list (labelWidth, captionWidth), so the
// rows don't read as a pattern. The list that holds them takes aria-busy.
import HListRow from "./HListRow.vue";
import HSkeleton from "./HSkeleton.vue";

withDefaults(
  defineProps<{
    /** A 24px shape where the row's icon will be. */
    icon?: boolean;
    /** A bar on a second line, where the caption will be. */
    caption?: boolean;
    /** px for a number, any CSS length otherwise. */
    labelWidth?: number | string;
    captionWidth?: number | string;
  }>(),
  { icon: false, caption: false, labelWidth: "40%", captionWidth: "65%" }
);
</script>

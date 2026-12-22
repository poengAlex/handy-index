<template>
  <header
    :class="[
      'h-page-header',
      { 'h-page-header--no-lead': !lead && !$slots.lead }
    ]"
  >
    <div class="h-page-header__row">
      <div class="h-page-header__text">
        <component :is="`h${level}`" class="text-h3 h-page-header__title">{{
          title
        }}</component>
        <p v-if="lead || $slots.lead" class="text-body-lg h-page-header__lead">
          <slot name="lead">{{ lead }}</slot>
        </p>
      </div>
      <div v-if="$slots.actions" class="h-page-header__actions">
        <slot name="actions" />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
// The top of a page on a wide screen (design.md 6.8 Page bar, 7.1): the
// page's title, an optional lead line, and its actions as labelled buttons on
// the title's right. The bar above it keeps only the menu or the way back.
// The owner's pick: D on /test/page-header.
//
// On a phone (below 600px) the title is in the bar and nowhere else, and the
// actions are the bar's icons (HPageBar's #actions). So there the header
// keeps only the lead: the title stays for screen readers alone, as the
// page's heading, and the actions slot is hidden. The page puts the title in
// HPageBar at that width itself.
withDefaults(
  defineProps<{
    title: string;
    /** One line under the title, in the secondary colour. */
    lead?: string;
    /** The title's heading level. 1, as the page's own heading. */
    level?: 1 | 2 | 3;
  }>(),
  { lead: "", level: 1 }
);
</script>

<style scoped lang="scss">
.h-page-header {
  margin-bottom: var(--space-lg);
}

// the title and lead on the left, the actions on the right, level with the
// lead's last line; with too little room the actions wrap under the text
.h-page-header__row {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-sm) var(--space-md);
}

.h-page-header__text {
  flex: 1 1 280px;
  min-width: 0;
}

.h-page-header__title {
  margin: 0;
}

.h-page-header__lead {
  margin: var(--space-xs) 0 0;
  color: var(--color-text-secondary);
}

.h-page-header__actions {
  flex: none;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

@media (max-width: 599.98px) {
  .h-page-header {
    margin-bottom: var(--space-md);
  }

  // read out, not shown: the bar shows the title on a phone
  .h-page-header__title {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }

  .h-page-header__lead {
    margin-top: 0;
  }

  // nothing left to show: the page starts right under the bar
  .h-page-header--no-lead {
    margin-bottom: 0;
  }

  .h-page-header__actions {
    display: none;
  }
}
</style>

<template>
  <q-item
    v-ripple="clickable || !!to"
    :clickable="clickable"
    :to="to || undefined"
    class="h-list-row"
    :class="{ 'h-list-row--active': active }"
    @click="onClick"
  >
    <q-item-section
      v-if="icon || $slots.leading"
      avatar
      class="h-list-row__leading"
    >
      <slot name="leading">
        <q-icon :name="icon" size="24px" />
      </slot>
    </q-item-section>

    <q-item-section>
      <q-item-label class="h-list-row__label">
        <slot name="label">
          <span class="text-body-compact">{{ label }}</span>
        </slot>
        <slot name="suffix" />
      </q-item-label>
      <q-item-label
        v-if="caption || $slots.caption"
        class="h-list-row__caption text-body-sm"
        ><slot name="caption">{{ caption }}</slot></q-item-label
      >
      <div v-if="$slots.below" class="h-list-row__below">
        <slot name="below" />
      </div>
    </q-item-section>

    <q-item-section
      v-if="chevron || $slots.trailing"
      side
      class="h-list-row__trailing"
    >
      <slot name="trailing">
        <q-icon name="chevron_right" size="20px" class="h-list-row__chevron" />
      </slot>
    </q-item-section>

    <!-- attaches to the row itself — a q-tooltip passed here hovers the
         whole tap target, not one of its sections. Out-of-flow children
         only; anything with layout would land inside the row's flex line. -->
    <slot />
  </q-item>
</template>

<script setup lang="ts">
// A single grouped-list row — the canonical "settings / menu row" (Cards →
// Card rules, row-list form). Card surface, hover tint, 52px min target;
// HList draws the inset hairline when grouped. The #leading slot takes a
// radio, the #trailing slot a toggle/value; otherwise a chevron
// promises the forward page transition. The #below slot takes supplementary
// content under the caption (a spec line, chips) — the row grows for it, so
// keep it quiet. The #label slot replaces the label's plain text with markup
// of its own (HFileRow's name, cut in the middle), and #caption the
// caption's (HSkeletonRow's bars). The default slot is for
// out-of-flow children — a q-tooltip for the row's shortcut, say. The whole
// row is the tap target.
const props = withDefaults(
  defineProps<{
    label: string;
    caption?: string;
    icon?: string;
    chevron?: boolean;
    clickable?: boolean;
    active?: boolean;
    /** route target — renders the row as a router-link (like HNavCard) */
    to?: string;
  }>(),
  {
    caption: "",
    icon: "",
    chevron: false,
    clickable: true,
    active: false,
    to: ""
  }
);

const emit = defineEmits<{ click: [] }>();

function onClick() {
  if (props.clickable || props.to) emit("click");
}
</script>

<style scoped lang="scss">
.h-list-row {
  position: relative;
  min-height: 52px;
  padding: var(--row-pad-y) var(--card-inset);
  color: var(--color-text-primary);
  // `to` renders the row as a router-link <a>, which app.scss's global
  // `a:hover { text-decoration: underline }` (0,1,1) then claims. !important
  // rather than a heavier selector, matching HNavCard / HDrawerItem /
  // HProductCard, which all solved this the same way.
  text-decoration: none !important;
}

// A trailing control too wide to sit beside the text (a segmented control on
// a phone) wraps under it, right-aligned, instead of running over the
// caption: the text keeps at least 8em before the row gives up its one line.
// Toggles, chevrons and short values never get near that.
.h-list-row {
  flex-wrap: wrap;
}

.h-list-row > .q-item__section--main {
  min-width: min(8em, 100%);
}

.h-list-row__trailing {
  margin-left: auto;
  padding-left: var(--row-trailing-gap);
}

// keep the leading icon / control tight rather than the 56px avatar gutter.
// The icon is centred on all the text, label and caption together (Quasar's
// avatar section is `justify-center`): the owner's pick, B on brand-ux
// /test/row-icon-align (2026-11-18, after C had shipped in v4.19).
.h-list-row__leading {
  min-width: 0;
  padding-right: var(--row-icon-gap);
  color: var(--color-text-secondary);
}

.h-list-row--active {
  color: var(--color-text-link);
}

// brand row-hover tint instead of Quasar's neutral wash (only when clickable),
// laid over the row's fill rather than replacing it: a separated row is its
// own card, and the translucent tint alone let the page show through
// Only where a pointer really hovers: a touch screen keeps :hover on the last
// thing touched, so the row would stay tinted after a tap, and on whatever row
// comes to lie under that spot after a page change.
@media (hover: hover) {
  .h-list-row.q-item--clickable:hover {
    background-image: linear-gradient(
      var(--color-row-hover),
      var(--color-row-hover)
    );
  }
}

.h-list-row :deep(.q-focus-helper) {
  display: none;
}

.h-list-row__label {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  flex-wrap: wrap;
}

// right under the label, without q-item's 4px between two labels, so label
// and caption read as one block
.h-list-row__label + .h-list-row__caption {
  margin-top: 0;
  color: var(--color-text-secondary);
}

// supplementary block under the caption — quiet by default, its own content
// decides the type scale
.h-list-row__below {
  margin-top: var(--space-2xs);
  color: var(--color-text-secondary);
}

.h-list-row__chevron {
  color: var(--color-text-tertiary);
}
</style>

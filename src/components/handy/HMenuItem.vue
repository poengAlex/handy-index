<template>
  <q-item
    clickable
    :disable="disable"
    :to="to || undefined"
    :role="choice ? 'menuitemradio' : 'menuitem'"
    :aria-checked="choice ? (selected ? 'true' : 'false') : undefined"
    :class="['h-menu-item', { 'h-menu-item--danger': danger }]"
    @click="onClick"
  >
    <q-item-section v-if="icon || choice" avatar class="h-menu-item__icon">
      <q-icon
        v-if="choice"
        name="check"
        size="20px"
        :class="{ 'h-menu-item__check--off': !selected }"
      />
      <q-icon v-else :name="icon" size="20px" />
    </q-item-section>

    <q-item-section class="h-menu-item__label">
      <slot name="label">{{ label }}</slot>
    </q-item-section>

    <q-item-section v-if="shortcut" side class="h-menu-item__end">
      {{ shortcut }}
    </q-item-section>
    <q-item-section v-else-if="more" side class="h-menu-item__end">
      <q-icon name="chevron_right" size="20px" />
    </q-item-section>

    <!-- attaches to the item itself: the q-menu an item with `more` opens,
         a q-tooltip. Out-of-flow children only. -->
    <slot />
  </q-item>
</template>

<script setup lang="ts">
// One item of a menu (design.md 6.5, Menu), inside a q-menu's q-list. 44px
// tall with a mouse or a finger. A 20px icon in the secondary grey, 12px
// before the label; at the end a shortcut in the tertiary grey, or a chevron
// for an item that opens more, otherwise nothing. Items you choose between
// (`choice`) drop their icons, and the selected one shows a check in the
// icon's place; its label keeps the primary text colour. `danger` is red,
// `disable` 50% (the kit's disabled rule). The owner's pick on brand-ux
// /test/menu-items: anatomy D, height G.
//
// It reports the click and the page acts, closing the menu too: put
// v-close-popup on the item (not on one that opens more). #label replaces
// the label's text with markup; the default slot is for out-of-flow
// children, attached to the whole item: the q-menu an item with `more`
// opens, a q-tooltip.
const props = withDefaults(
  defineProps<{
    label?: string;
    icon?: string;
    /** Shown at the end ("Ctrl+C"). */
    shortcut?: string;
    /** It opens more: a chevron at the end. */
    more?: boolean;
    /** One of a set you choose between: no icon, a check when selected. */
    choice?: boolean;
    selected?: boolean;
    /** It destroys something: red. */
    danger?: boolean;
    disable?: boolean;
    /** route target: renders the item as a router-link */
    to?: string;
  }>(),
  {
    label: "",
    icon: "",
    shortcut: "",
    more: false,
    choice: false,
    selected: false,
    danger: false,
    disable: false,
    to: ""
  }
);

const emit = defineEmits<{ click: [] }>();

function onClick() {
  if (!props.disable) emit("click");
}
</script>

<style scoped lang="scss">
.h-menu-item {
  min-height: 44px;
  padding: 0 var(--space-sm);
  color: var(--color-text-primary);
  font-size: var(--text-body-compact-size);
  line-height: 1.25;
  // `to` renders it as a link, which a host's a:hover would underline
  text-decoration: none !important;
}

.h-menu-item__icon {
  min-width: 0;
  padding-right: 12px;
  color: var(--color-text-secondary);
}

.h-menu-item__check--off {
  visibility: hidden;
}

.h-menu-item__end {
  padding-left: var(--space-sm);
  color: var(--color-text-tertiary);
  font-size: var(--text-body-sm-size);
  font-variant-numeric: tabular-nums;
}

.h-menu-item--danger,
.h-menu-item--danger .h-menu-item__icon {
  color: var(--color-text-error);
}

// a selected route keeps the primary text, as a selected choice does
.h-menu-item.q-router-link--active:not(.h-menu-item--danger) {
  color: var(--color-text-primary);
}

// the row tint, as HListRow, in place of Quasar's grey wash
.h-menu-item :deep(.q-focus-helper) {
  display: none;
}

@media (hover: hover) {
  .h-menu-item.q-item--clickable:hover {
    background: var(--color-row-hover);
  }
}

// inside the edge: a menu scrolls its content, which would clip a ring
// drawn outside the item
.h-menu-item:focus-visible {
  outline: 2px solid var(--color-stroke-focus);
  outline-offset: -2px;
}
</style>

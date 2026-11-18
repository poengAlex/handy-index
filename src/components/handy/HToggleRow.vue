<template>
  <HListRow
    :label="label"
    :caption="caption"
    :icon="icon"
    :clickable="!disable"
    class="h-toggle-row"
    :class="{ 'h-toggle-row--captioned': !!caption }"
    @click="emit('update:modelValue', !modelValue)"
  >
    <template v-if="$slots.leading" #leading>
      <slot name="leading" />
    </template>
    <template #trailing>
      <q-toggle
        :model-value="modelValue"
        color="primary"
        :aria-label="label"
        :disable="disable"
        @update:model-value="emit('update:modelValue', $event)"
        @click.stop
      />
    </template>
    <template v-if="help" #suffix>
      <HHelpTip
        :title="label"
        :text="help"
        :detail="helpDetail"
        :note="helpNote"
      />
    </template>
    <q-tooltip v-if="tooltip" max-width="300px">{{ tooltip }}</q-tooltip>
  </HListRow>
</template>

<script setup lang="ts">
// A toggle settings row — HListRow with the switch wiring baked in: the
// whole row flips the value, and a direct tap on the switch is stopped so
// it can't double-flip. Toggle = an independent on/off setting (§6); it
// sits trailing, one row per card or grouped in an HList.
import HListRow from "./HListRow.vue";
import HHelpTip from "./HHelpTip.vue";

withDefaults(
  defineProps<{
    modelValue: boolean;
    label: string;
    caption?: string;
    icon?: string;
    /** Nothing to answer yet — the switch greys out and the row stops taking
     * the click, rather than the setting disappearing. Say WHY in the caption
     * or the tooltip: a control that cannot explain itself is the one thing a
     * disabled control always is. */
    disable?: boolean;
    /** One-line explanation on hover, for a row kept to a single line —
     * where a caption would say it in the layout, this says it over it. */
    tooltip?: string;
    /** Explanation behind a ? beside the label — same three parts as
     * HLabeledSlider's, and the same reason: a switch whose consequence is
     * not obvious needs the consequence written down next to it. */
    help?: string;
    helpDetail?: string;
    helpNote?: string;
  }>(),
  {
    caption: "",
    icon: "",
    disable: false,
    tooltip: "",
    help: "",
    helpDetail: "",
    helpNote: ""
  }
);

const emit = defineEmits<{ "update:modelValue": [value: boolean] }>();
</script>

<style scoped lang="scss">
// On a phone the switch sits on the label's line and the caption runs the whole
// row under it: the switch only needs one line, and beside the text it took
// about 60px from all of them, so a caption of two lines came out as three.
@media (max-width: 599.98px) {
  .h-toggle-row > :deep(.h-list-row__trailing) {
    position: absolute;
    // the 40px switch centred on the label's 24px line, which starts after
    // the row's top padding
    top: calc(var(--row-pad-y) - 8px);
    right: 12px;
    padding-left: 0;
  }

  .h-toggle-row :deep(.h-list-row__label) {
    padding-right: 56px;
  }

  // with a caption under the switch's line, the leading part keeps to the
  // top, beside the switch; without one the row is held at its 52px least
  // height and the label is centred in it, so the leading part stays
  // centred too
  .h-toggle-row--captioned > :deep(.h-list-row__leading) {
    align-self: flex-start;
  }
}
</style>

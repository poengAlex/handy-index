<template>
  <div class="h-error-page">
    <div class="h-error-page__stack">
      <HLogo variant="mark" :height="56" class="h-error-page__mark" />
      <component :is="`h${level}`" class="text-h2 h-error-page__title">{{
        title
      }}</component>
      <p class="text-body prose h-error-page__body">{{ body }}</p>
      <p class="text-body-sm h-error-page__ref">
        {{ kitLabelWith("errorCode", { value: String(code) })
        }}<template v-if="shownAddress"> · {{ shownAddress }}</template>
      </p>
      <div class="h-error-page__actions">
        <HBtn :label="primaryLabel" :to="primaryTo" @click="emit('primary')" />
        <HBtn
          v-if="secondaryLabel"
          variant="secondary"
          :label="secondaryLabel"
          :to="secondaryTo"
          @click="emit('secondary')"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// A full-page error, for 404 and 500 (design.md 7.4): the brand mark, a
// heading, one line, and under it in small grey type the error and the page's
// address ("Error 404 · next.handyverse.com/library/old-script"), then two
// buttons, the likely fix first and the other way out second. Centred in the
// page. The owner's pick: C+ on /test/error-page.
//
// The words are the page's (10.4): it passes the heading, the line and the
// button labels. The component says only "Error {code}" by itself. The
// address is the current one unless the page gives its own, shown without
// https:// and broken anywhere to fit; `address=""` leaves it out.
//
// It reports the presses (`primary`, `secondary`) and takes `primaryTo` /
// `secondaryTo` for a plain link; the page decides what each one does.
import { computed, inject } from "vue";
import { routeLocationKey } from "vue-router";
import HBtn from "./HBtn.vue";
import HLogo from "./HLogo.vue";
import { kitLabelWith } from "./labels";

const props = withDefaults(
  defineProps<{
    /** The HTTP status: 404 for a page that doesn't exist, 500 for ours. */
    code: number | string;
    title: string;
    /** The one line under the heading. */
    body: string;
    /** The address shown after the code, without https://. Leave it out for
     * the current one; "" shows the code alone. */
    address?: string;
    /** The likely fix: "Back to home" on a 404, "Try again" on a 500. */
    primaryLabel: string;
    primaryTo?: string;
    /** The other way out: "Go back" on a 404, "Back to home" on a 500. */
    secondaryLabel?: string;
    secondaryTo?: string;
    /** The heading's level. 1, as the page's only heading. */
    level?: 1 | 2 | 3;
  }>(),
  { secondaryLabel: "", level: 1 }
);

const emit = defineEmits<{ primary: []; secondary: [] }>();

// The route, when the host has a router, so the address follows a change of
// page; read through inject so a host without one gets no warning.
const route = inject(routeLocationKey, null);

const shownAddress = computed(() => {
  if (props.address !== undefined) return withoutScheme(props.address);
  void route?.fullPath;
  return typeof window === "undefined"
    ? ""
    : withoutScheme(window.location.href);
});

function withoutScheme(url: string) {
  return url.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "");
}
</script>

<style scoped lang="scss">
// The page owns its height; the error fills what it is given and centres in
// it. In a q-page: <q-page class="column"><HErrorPage … /></q-page>.
.h-error-page {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 100%;
  padding: var(--space-md) var(--page-gutter, var(--space-md));
  text-align: center;
  color: var(--color-text-primary);
}

.h-error-page__stack {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
  max-width: 560px;
  min-width: 0;
}

.h-error-page__mark {
  color: var(--color-text-primary);
  margin-bottom: var(--space-xs);
}

.h-error-page__title,
.h-error-page__body,
.h-error-page__ref {
  margin: 0;
}

.h-error-page__body {
  color: var(--color-text-secondary);
}

// the code and the address: quiet, a reference rather than a heading; a long
// address breaks anywhere rather than widening the page
.h-error-page__ref {
  margin-top: calc(-1 * var(--space-2xs));
  max-width: 100%;
  overflow-wrap: anywhere;
  color: var(--color-text-tertiary);
}

.h-error-page__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-sm);
  margin-top: var(--space-xs);
}

// on a phone the two buttons stack at full width, the likely fix on top
@media (max-width: 599.98px) {
  .h-error-page__actions {
    flex-direction: column;
    align-self: stretch;

    :deep(.h-btn) {
      width: 100%;
    }
  }
}
</style>

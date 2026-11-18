<template>
  <ol class="h-steps">
    <li
      v-for="(name, i) in steps"
      :key="i"
      :class="['h-steps__step', `h-steps__step--${stateOf(i)}`]"
      :aria-current="stateOf(i) === 'current' ? 'step' : undefined"
    >
      <span v-if="i > 0" class="h-steps__line" aria-hidden="true" />
      <span class="h-steps__mark">
        <span class="h-steps__dot" aria-hidden="true">
          <q-icon v-if="stateOf(i) === 'done'" name="check" />
          <template v-else>{{ i + 1 }}</template>
        </span>
        <span
          class="text-body-sm h-steps__label"
          :aria-hidden="stateOf(i) === 'done' ? 'true' : undefined"
          >{{ name }}</span
        >
        <span v-if="stateOf(i) === 'done'" class="h-steps__sr">{{
          kitLabelFor("stepDone", name)
        }}</span>
      </span>
    </li>
  </ol>
</template>

<script setup lang="ts">
// Where you are in a setup of a few steps (design.md 6.8, Steps): numbered
// 32px circles joined by a line, each step's name under its circle. The
// current step is Brand Blue with its number, a done step the success colour
// with a check, a step to come grey. The first name sits at the left edge and
// the last at the right, so the row lines up with the cards under it. For up
// to five steps with short names. The owner's pick: C on /test/stepper
// (onboardingv4's numbered circles).
//
// It only shows the place; it isn't a control. The page moves `current` on.
import { kitLabelFor } from "./labels";

const props = withDefaults(
  defineProps<{
    /** The steps' names, in order. Up to five, each a word or two. */
    steps: string[];
    /** The current step's number, counted from 1. The steps before it are
     * done; past the last step every step is done. */
    current?: number;
  }>(),
  { current: 1 }
);

function stateOf(i: number): "done" | "current" | "todo" {
  if (i + 1 < props.current) return "done";
  return i + 1 === props.current ? "current" : "todo";
}
</script>

<style scoped lang="scss">
// The circles are evenly spaced with a line between each two. Each name hangs
// under its circle, out of the flow, so the circles stay on one line; the
// padding below is the room the names take.
.h-steps {
  display: flex;
  align-items: center;
  min-width: 0;
  margin: 0;
  padding: 0 0 28px;
  list-style: none;
}

.h-steps__step {
  display: flex;
  flex: 1;
  align-items: center;
  min-width: 0;

  &:first-child {
    flex: none;
  }
}

.h-steps__line {
  flex: 1;
  height: 1px;
  margin: 0 var(--space-xs);
  background: var(--color-stroke-default);
}

.h-steps__mark {
  position: relative;
  flex: none;
}

.h-steps__dot {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-full);
  font-size: var(--text-body-sm-size);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  // the chip's fill, which never blends into the surface it is on
  background: var(--h-chip-bg);
  color: var(--color-text-secondary);

  .q-icon {
    font-size: 18px;
  }
}

.h-steps__label {
  position: absolute;
  top: calc(100% + var(--space-2xs));
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  color: var(--color-text-secondary);
}

// the first name flush left, the last flush right
.h-steps__step:first-child .h-steps__label {
  left: 0;
  transform: none;
}

.h-steps__step:last-child .h-steps__label {
  left: auto;
  right: 0;
  transform: none;
}

.h-steps__step--current {
  .h-steps__dot {
    background: var(--color-action-primary);
    color: var(--color-action-primary-label);
  }

  .h-steps__label {
    color: var(--color-text-primary);
    font-weight: 600;
  }
}

.h-steps__step--done {
  .h-steps__dot {
    background: var(--color-feedback-positive);
    color: var(--color-text-on-fill);
  }

  .h-steps__label {
    color: var(--color-text-primary);
  }
}

// a done step's name is read out with "done"; the check alone is only seen
.h-steps__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
</style>

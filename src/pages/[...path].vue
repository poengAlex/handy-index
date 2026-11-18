<template>
  <div class="not-found">
    <HErrorPage
      :code="404"
      :title="$t('errors.notFound.title')"
      :body="$t('errors.notFound.body')"
      :primary-label="$t('common.action.backToHome')"
      primary-to="/"
      :secondary-label="$t('errors.notFound.goBack')"
      @secondary="router.back()"
    />
  </div>
</template>

<script setup lang="ts">
// The kit's full-page error (design.md 7.4): the mark, a heading, one line,
// "Error 404" with the address, then Back to home and Go back.
import { useRouter } from "vue-router";
import { HErrorPage } from "@/components/handy";

const router = useRouter();
</script>

<style scoped lang="scss">
.not-found {
  display: flex;
  min-height: 100vh;
  min-height: 100dvh;
  background: var(--color-bg-page);
}
</style>

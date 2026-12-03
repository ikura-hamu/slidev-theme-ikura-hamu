<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    x?: number | string;
    y: number | string;
    width: number | string;
    height?: number | string;
    z?: number | string;
  }>(),
  { z: 100 },
);

const positionStyle = computed(() => ({
  left: props.x === undefined ? undefined : `${Number(props.x)}px`,
  top: `${Number(props.y)}px`,
  width: `${Number(props.width)}px`,
  height: props.height === undefined ? undefined : `${Number(props.height)}px`,
  zIndex: Number(props.z),
}));
</script>

<template>
  <div class="overlay-box" :style="positionStyle">
    <slot />
  </div>
</template>

<style scoped>
.overlay-box {
  position: absolute;
  box-sizing: border-box;
  padding: 12px 16px;
  border: 2px solid var(--ikura-slide-primary);
  border-radius: 14px;
  color: var(--ikura-slide-text);
  background: var(--ikura-slide-background);
  box-shadow: var(--ikura-slide-shadow);
  text-align: left;
  pointer-events: auto;
}

.overlay-box :deep(p) {
  margin-block: 0.25em;
}

.overlay-box > :deep(:first-child) {
  margin-top: 0;
}

.overlay-box > :deep(:last-child) {
  margin-bottom: 0;
}
</style>

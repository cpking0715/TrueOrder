<script setup lang="ts">
defineProps<{ presetKey: string; label: string }>();
defineEmits<{ fill: [] }>();
</script>

<template>
  <button
    type="button"
    class="badge info small preset"
    :data-testid="`quickstart-preset-${presetKey}`"
    :title="`填入${label}行业词与当前受众默认词，可手动增删`"
    @click="$emit('fill')"
  >
    {{ label }}词库
  </button>
</template>

<template>
  <div style="padding: 1rem; border: 2px dashed #42b883;">
    <p>{{ message }}</p>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';

export default defineComponent({
  name: 'RemoteComponent',
  setup() {
    const message = ref<string>('Un mensaje desde el remote para rubénbot. Yésica, hola');

    return {
      message
    };
  }
});
</script>

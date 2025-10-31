<template>
  <div style="padding: 1rem; border: 2px solid #35495e;">
    <h1>🏠 {{ title }}</h1>
    <RemoteComponent />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';

export default defineComponent({
  name: 'App',
  setup() {
    const title = ref<string>('App que es mi host o shell del microfrontend');

    return {
      title
    };
  }
});
</script>

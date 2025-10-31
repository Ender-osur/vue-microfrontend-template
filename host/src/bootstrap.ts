import { createApp, defineAsyncComponent } from 'vue';
import App from './App.vue';

const app = createApp(App);
const RemoteComponent = defineAsyncComponent(() => import('remoteApp/RemoteComponent'));
app.component('RemoteComponent', RemoteComponent);
app.mount('#app');


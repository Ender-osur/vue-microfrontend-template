import { watchRemote } from './utils/watchRemoteUpdates';

import('./bootstrap');

watchRemote('remoteApp', 'http://localhost:3001');


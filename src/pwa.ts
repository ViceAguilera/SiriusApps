import { registerSW } from 'virtual:pwa-register';

// autoUpdate: el SW nuevo toma el control solo; immediate registra sin esperar al evento load.
registerSW({ immediate: true });

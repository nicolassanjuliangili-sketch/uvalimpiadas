// Raíz de la web, deducida de dónde está cargado el juego: así /solo también funciona en una copia de prueba dentro de una subcarpeta
export const RAIZ = new URL('../', import.meta.url).href;

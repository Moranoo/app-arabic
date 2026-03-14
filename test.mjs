import { JSDOM } from 'jsdom';

const dom = new JSDOM('<div id="app"></div>', {
  url: 'http://localhost/',
});
global.document = dom.window.document;
global.window = dom.window;
global.location = dom.window.location;
global.HTMLElement = dom.window.HTMLElement;
global.Node = dom.window.Node;

import('./js/app.js').then(() => {
  setTimeout(() => {
    console.log('App HTML length:', document.getElementById('app').innerHTML.length);
  }, 100);
}).catch(e => {
  console.error('Failed module import:', e);
});

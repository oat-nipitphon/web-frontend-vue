# frontend-vue

## Status	ความหมาย	กรณีใช้งาน
- 200	OK	ดึงข้อมูลสำเร็จ
- 201	Created	สร้างข้อมูลสำเร็จ
- 204	No Content	สำเร็จ แต่ไม่มี Response Body
- 400	Bad Request	Request ไม่ถูกต้อง
- 401	Unauthorized	ยังไม่ได้ยืนยันตัวตน
- 403	Forbidden	ไม่มีสิทธิ์เข้าถึง
- 404	Not Found	ไม่พบข้อมูล
- 422	Unprocessable Content	Validation ไม่ผ่าน
- 500	Internal Server Error	Server เกิดข้อผิดพลาด

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

# Деплой на Netlify

## Важно: заливайте ВСЮ папку

В папке должны быть:
- `index.html` (главный файл, ~100 КБ)
- `js/site.js`
- `Judges/` (фото)
- `AKDetailing.jpg`, `QRPay.jpg`, `OG-image.jpg`
- `privacy_policy.pdf`
- `_headers`, `netlify.toml`

## Шаги

1. Netlify → **Deploys** → перетащите **всю папку** проекта (не только index.html)
2. **Deploy settings** → Publish directory: `.`
3. **Clear cache and deploy site**
4. Подождите 1–2 минуты
5. Откройте в **режиме инкогнито**: https://siberianbarberbattle.ru

## Проверка что деплой новый

Откройте исходный код страницы (Ctrl+U). НЕ должно быть:
- `fonts.googleapis.com`
- `unpkg.com/leaflet` в `<head>`

Должно быть:
- большой блок `<style>` внутри index.html
- `<script src="js/site.js?v=5" defer>`
- карта: `yandex.ru/map-widget` (не unpkg/cartocdn)

## Если сайт открывается только через VPN

Чаще всего это **не баг JS**, а доступ к хостингу (Netlify) или DNS из РФ.

1. Залейте заново **всю папку** и сделайте **Clear cache and deploy**
2. Проверьте в инкогнито: открывается ли `https://siberianbarberbattle.ru` без VPN
3. Отправка заявки идёт на `script.google.com` — в РФ он иногда недоступен без VPN (форма на сайте при этом должна **отображаться**)
4. Если без VPN не открывается даже HTML — рассмотрите зеркало на российском хостинге или CDN перед доменом

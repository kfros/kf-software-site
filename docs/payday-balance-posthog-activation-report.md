# Payday Balance Calculator — PostHog EU Activation & Verification Report

- **Brief ID:** `cash-timing-posthog-activation-001`
- **Date:** `2026-11-18`
- **Final Status:** **`NEEDS_EXTERNAL_VERIFICATION`** (fail-closed: `NEXT_PUBLIC_POSTHOG_PAYDAY_ENABLED=false` and `NEXT_PUBLIC_POSTHOG_PAYDAY_ALLOW_NON_PROD=false` retained in the built `out/` artifact because live browser smoke inspection in PostHog EU UI and personless event deletion verification require an active Chrome DevTools connection and authenticated PostHog EU session).

---

## 1. Итоговый статус: `NEEDS_EXTERNAL_VERIFICATION`

В соответствии с правилом `fail_closed` спецификации:
- В среде выполнения отсутствуют активное подключение к Google Chrome DevTools (`Could not find DevToolsActivePort for chrome at C:\Users\acer\AppData\Local\Google\Chrome\User Data\DevToolsActivePort` / `connect ECONNREFUSED ::1:9222`) и авторизованный коннектор/сессия к UI PostHog Cloud EU (`https://eu.posthog.com/project/356654/`).
- Поскольку спецификация прямо запрещает засчитывать голый HTTP 200 или mock-тесты как подтверждение live-доставки без проверки сохранённых `properties` в PostHog Activity и без проверки механизма точечного удаления personless-событий, сборка переведена в безопасное состояние `NEXT_PUBLIC_POSTHOG_PAYDAY_ENABLED=false`, `NEXT_PUBLIC_POSTHOG_PAYDAY_ALLOW_NON_PROD=false`.

---

## 2. Изменённые файлы, состояние репозитория и результаты команд

- **Базовый коммит (`HEAD`):** `6a3f503bf0b99a4293156edd1bc18bc62caa508e`
- **Рабочее дерево (`git status --short`):** dirty (содержит подготовленные изменения этого задания):
  - `M src/app/tools/payday-balance/PaydayBalanceCalculatorClient.tsx` — обновлён текст раскрытия хранения событий (3 месяца в PostHog EU с ежемесячной очисткой + отдельный срок 90 дней для локального ID браузера) и уточнено, что остановка измерения или очистка `localStorage` не удаляет автоматически ранее принятые серверные события.
  - `M src/app/privacy-policy/page.tsx` — раздел 7 (`Analytics and Session Recording`, дата обновления `18.11.2026`) дополнен описанием изоляции `/tools/payday-balance/` и `/research/cash-timing/` от Microsoft Clarity и фактической политикой хранения PostHog EU (3 месяца + ежемесячная очистка, 90 дней для локального UUID).
  - `M docs/payday-balance-posthog-eu-setup.md` — зафиксированы проверенные настройки проекта `356654` (`Payday Balance`), 3-месячный срок хранения с ежемесячной очисткой, инструкция отката (rollback) и формула пересечения множеств для Activation.
  - `M backend/cash_timing_metrics/tests/test_frontend_contract.js` — добавлены автотесты с локальными mock-часами для дня `D` и `D+1` (сохранение `distinct_id` и `first_source=pinterest`, повторный расчёт против визита без расчёта), retry при HTTP `429` с сохранением того же `uuid` события, фиксированное истечение через 90 дней с повторным запросом согласия и синхронизация отзыва через `storage`.
  - `?? docs/payday-balance-posthog-activation-report.md` — настоящий отчёт.
  - `.env.local` (игнорируется git через `.gitignore:4:.env*.local`) — добавлены `NEXT_PUBLIC_POSTHOG_PAYDAY_TOKEN` (публичный write-only токен проекта `356654`), `NEXT_PUBLIC_POSTHOG_PAYDAY_ENABLED=false`, `NEXT_PUBLIC_POSTHOG_PAYDAY_ALLOW_NON_PROD=false` с сохранением существующих переменных `NEXT_PUBLIC_CLARITY_PROJECT_ID` и `NEXT_PUBLIC_KE_REQUEST_API_URL`.

### Выполненные команды
1. `node backend/cash_timing_metrics/tests/test_frontend_contract.js` — **PASS** (`exit code 0`: `All v3 frontend engine, PostHog EU telemetry, and shell contract tests passed!`).
2. `npm run typecheck` (`tsc --noEmit`) — **PASS** (`exit code 0`).
3. `npm run lint` (`next lint`) — **PASS** (`exit code 0`; только pre-existing предупреждения `@next/next/no-img-element` в `chillpup/page.tsx`, `page.tsx`, `HeroPhones.tsx`).
4. `npm run build` (`next build && node scripts/inject-payday-csp.mjs`) — **PASS** (`exit code 0`, сгенерировано 22/22 статических маршрутов, инжектированы 8 SHA-256 хешей inline-скриптов в `out/tools/payday-balance/index.html`).

---

## 3. Матрица проверок (`PASS` / `FAIL` / `NOT_RUN` / `NOT_YET_OBSERVABLE`)

| Проверка | Статус | Доказательство / Ограничение |
|---|---|---|
| Конфигурация `.env.local` и игнорирование в git | **PASS** | `git check-ignore -v .env.local` → `.gitignore:4:.env*.local`; секретные `phx_` ключи отсутствуют |
| Обновление текста хранения (3 мес. PostHog EU + 90 дн. browser ID) | **PASS** | Обновлено в `PaydayBalanceCalculatorClient.tsx`, `privacy-policy/page.tsx`, `docs/payday-balance-posthog-eu-setup.md` |
| Consent `unknown`/`rejected`: 0 отправок, 0 persistent ID | **PASS** | Проверено в `test_frontend_contract.js` |
| Старое Clarity/v2 согласие и сохранение вводов не включают PostHog | **PASS** | Проверено в `test_frontend_contract.js` (`kf_analytics_consent=accepted`, `cash_timing_usage_consent_v2=accepted`) |
| `Accept`: один `calculator_visit`, StrictMode remount не дублирует | **PASS** | Проверено в `test_frontend_contract.js` (unmount + remount) |
| Валидный `Calculate` → 1 событие; invalid/restore/double-click → 0 лишних | **PASS** | Проверено в `test_frontend_contract.js` |
| Неизменённый пример → `example_calculation_completed`; изменённый → `own-mode` | **PASS** | Проверено в `test_frontend_contract.js` |
| Атрибуция `src`/`utm_source`/referrer, алиасы Threads/Pinterest, защита от спуфинга | **PASS** | Проверено в `test_frontend_contract.js` (`facebook.com.attacker.example` → `other_referral`) |
| Отзыв согласия синхронизирован между вкладками; in-flight/retry остановлены | **PASS** | Проверено в `test_frontend_contract.js` (`storage` event) |
| Ошибка `429`/сети не ломает расчёт; in-memory retry сохраняет тот же `uuid` | **PASS** | Проверено в `test_frontend_contract.js` (`clockReqs[1].uuid === clockReqs[2].uuid`) |
| Недоступный `localStorage`: 0 событий, расчёт и тема работают | **PASS** | Проверено в `test_frontend_contract.js` (`QuotaExceededError`) |
| Отсутствие sentinel-значений в запросах, `properties` и `document.title` | **PASS** | Проверено в `test_frontend_contract.js` (`SENTINEL_BILL_LABEL_998877`, `987654.32`, `EUR`, даты) |
| Отсутствие Clarity в `out/tools/payday-balance/index.html` и `routeGate.ts` | **PASS** | Проверено по экспортированному HTML и fail-closed `isIsolatedFinancialRoute` |
| Локальные mock-часы: день `D` и `D+1`, фиксированное истечение через 90 дней | **PASS** | Проверено в `test_frontend_contract.js` |
| Контролируемый live smoke в браузере и проверка в PostHog EU Activity | **NOT_RUN** | Браузерный агент получил `ECONNREFUSED ::1:9222` (нет `DevToolsActivePort`); нет авторизованного доступа к UI PostHog EU |
| Точечное удаление personless-событий по `distinct_id` в PostHog EU | **NOT_RUN** | Требует авторизованного доступа к проекту `356654` в PostHog EU UI / API |
| Настоящий возврат на следующий календарный день в live-проекте | **NOT_YET_OBSERVABLE** | По правилам спецификации отмечается как `NOT_YET_OBSERVABLE` до реального наблюдения |

---

## 4. Live Event IDs, Synthetic `distinct_id` и статус удаления

- **Отправленные live-события:** `0` (временный live-прогон не запускался из-за отсутствия подключения к Chrome DevTools и отсутствия доступа к PostHog EU Activity для верификации и последующей очистки).
- **Список созданных synthetic `distinct_id`:** пуст (`[]`). В проект `356654` не было отправлено ни одного мусорного события.
- **Шаблон обращения в поддержку / админ-процесс PostHog EU (на случай, если точечное удаление personless-событий в UI недоступно после live smoke-теста владельца):**
  > Subject: Request to delete personless test events by distinct_id (EU Project ID 356654)
  >
  > Hello PostHog Support,
  > Please permanently delete all events in EU Cloud project ID `356654` (`Payday Balance`) where `distinct_id` is in the following list of synthetic smoke-test UUIDs (ingested with `$process_person_profile: false`):
  > - `<SMOKE_TEST_DISTINCT_ID_1>`
  > - `<SMOKE_TEST_DISTINCT_ID_2>`
  >
  > Thank you.

---

## 5. Политика хранения, согласие, изоляция Clarity и закрытый allowlist

- **Хранение событий на сервере:** 3 месяца в PostHog Cloud EU с ежемесячной фоновой очисткой (часть событий может оставаться примерно один дополнительный месяц до очередного прогона очистки).
- **Срок жизни локального ID браузера:** фиксированные 90 дней от момента создания (`cash_timing_metrics_browser_v3`), после чего ID и `first_source` удаляются, а согласие сбрасывается в `unknown`.
- **Изоляция от Clarity:** `MicrosoftClarity.tsx` и `AnalyticsConsentBanner.tsx` используют fail-closed гейт `isIsolatedFinancialRoute` (`src/components/analytics/routeGate.ts`), блокирующий инициализацию `window.clarity`, загрузку `clarity.ms/tag/...` и показ баннера Clarity на `/tools/payday-balance*` и `/research/cash-timing*`.
- **Закрытый allowlist `properties` (`schema_version: 3`):**
  - `$process_person_profile: false`
  - `schema_version: 3`
  - `tool: "payday_balance"`
  - `first_source`: enum (`facebook`, `x`, `threads`, `linkedin`, `reddit`, `moneysavingexpert`, `pinterest`, `youtube`, `google`, `bing`, `creator`, `site_internal`, `other_referral`, `direct_or_unknown`)
  - `visit_source`: тот же enum
  - `campaign`: `cash_timing_v1 | none`
  - `content`: `p01 | p02 | p03 | none`

---

## 6. Параметры подготовленного `out/` и инструкция по активации и откату (Rollback)

- **Путь к статическому экспорту:** `C:\Work\Projects\kf-software-site\out` (`out/tools/payday-balance/index.html`, размер `48 323` байт)
- **Время сборки (UTC):** `2026-11-18T15:03:56Z`
- **Вшитая конфигурация текущей сборки (`fail_closed`):**
  - `NEXT_PUBLIC_POSTHOG_PAYDAY_ENABLED=false`
  - `NEXT_PUBLIC_POSTHOG_PAYDAY_ALLOW_NON_PROD=false`
  - `NEXT_PUBLIC_POSTHOG_PAYDAY_TOKEN` задан в `.env.local` (`phc_...`, проект `356654`)
- **CSP в `out/tools/payday-balance/index.html`:** `default-src 'self'; script-src 'self' 'sha256-...' (8 хешей); style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://eu.i.posthog.com; form-action 'none'; base-uri 'self'; object-src 'none'`.

### Инструкция отката (Rollback)
Так как Next.js при `output: "export"` подставляет `NEXT_PUBLIC_POSTHOG_PAYDAY_*` в JS-бандл на этапе сборки, изменение переменных окружения только на хостинге не меняет статические файлы:
1. Установить `NEXT_PUBLIC_POSTHOG_PAYDAY_ENABLED=false` и `NEXT_PUBLIC_POSTHOG_PAYDAY_ALLOW_NON_PROD=false` в `.env.local`.
2. Выполнить `npm run build`.
3. Загрузить обновлённый каталог `out/` на Hostido.

---

## 7. Оставшиеся действия владельца сайта

1. **Провести контролируемый live smoke-тест (или включить удалённую отладку Chrome `chrome://inspect/#remote-debugging` на порту `9222` для автоматического прогона):**
   - Временно установить в `.env.local`: `NEXT_PUBLIC_POSTHOG_PAYDAY_ENABLED=true` и `NEXT_PUBLIC_POSTHOG_PAYDAY_ALLOW_NON_PROD=true`, выполнить `npm run build` и запустить `python -m http.server 8123 --directory out --bind 127.0.0.1`.
   - В чистом профиле браузера открыть `http://127.0.0.1:8123/tools/payday-balance/?src=pinterest&campaign=cash_timing_v1&content=p02`, убедиться в отсутствии запросов до согласия, нажать `Allow usage measurement` (`calculator_visit`), выполнить валидный расчёт (`own_calculation_completed`), нажать `Load example` → `Calculate` (`example_calculation_completed`), скопировать `Usage reference (browser UUID)` и нажать `Stop usage measurement`.
   - Проверить в `https://eu.posthog.com/project/356654/activity`, что все 3 события доставлены, содержат только разрешённые `properties` без финансовых данных и IP/GeoIP, исключить тестовый `distinct_id` из инсайтов и проверить процедуру его удаления.
2. **Собрать финальный production candidate для выгрузки на Hostido:**
   - Установить в `.env.local`:
     ```dotenv
     NEXT_PUBLIC_POSTHOG_PAYDAY_ENABLED=true
     NEXT_PUBLIC_POSTHOG_PAYDAY_ALLOW_NON_PROD=false
     ```
   - Выполнить `npm run build` и загрузить содержимое `out/` на `https://kf-software.com`.
   - После выгрузки проверить `https://kf-software.com/tools/payday-balance/` в чистом профиле и исключить новый проверочный `distinct_id` из продуктовых отчётов.

# Payday Balance Calculator — PostHog EU Enable & Smoke Test Report

- **Brief ID:** `cash-timing-posthog-enable-and-smoke-002`
- **Date:** `2026-11-22`
- **Overall Status:** **`READY_TO_UPLOAD`**
- **Current `out/` Artifact Status:** **`Production Candidate` (`NEXT_PUBLIC_POSTHOG_PAYDAY_ENABLED=true`, `NEXT_PUBLIC_POSTHOG_PAYDAY_ALLOW_NON_PROD=false`)**

---

## 1. Общий статус: `READY_TO_UPLOAD`

1. Все контрактные тесты (`test_frontend_contract.js`), `npm run typecheck` и `npm run lint` пройдены (`agent_verified`).
2. Проведён живой браузерный smoke-прогон (`owner_verified` на локальном стенде `http://127.0.0.1:8123`):
   - подтверждено отсутствие запросов к PostHog и Clarity до согласия (скриншот Network);
   - получены и проверены реальные `POST https://eu.i.posthog.com/i/v0/e/` (`200 OK`, `Referrer Policy: no-referrer`) для всех трёх типов событий (`calculator_visit`, `own_calculation_completed`, `example_calculation_completed`) и повторного `calculator_visit` при перезагрузке с сохранением `distinct_id: 4000b5d0-a095-4c62-80c9-088e8f140002` и без финансовых данных;
   - подтверждено отсутствие новых запросов после нажатия **Stop usage measurement**.
3. Временный локальный тестовый сервер (`PID 55800`) остановлен (порт `8123` закрыт), окружение переключено на `NEXT_PUBLIC_POSTHOG_PAYDAY_ENABLED=true` и `NEXT_PUBLIC_POSTHOG_PAYDAY_ALLOW_NON_PROD=false`, и собран финальный каталог `C:\Work\Projects\kf-software-site\out` (`Production Candidate`).

---

## 2. Матрица проверок (`PASS` / `FAIL` / `NOT_RUN` / `NOT_YET_OBSERVABLE`)

| Проверка | Статус | Кем проверено | Доказательство / Примечание |
|---|---|---|---|
| Контрактные тесты расчёта, согласия, атрибуции, `429` retry, `D`/`D+1`, 90-дн. TTL | **PASS** | `agent_verified` | `node backend/cash_timing_metrics/tests/test_frontend_contract.js` → код 0 |
| Проверка типов (`tsc --noEmit`) | **PASS** | `agent_verified` | `npm run typecheck` → код 0 |
| Линтер (`next lint`) | **PASS** | `agent_verified` | `npm run lint` → код 0 (только pre-existing предупреждения `no-img-element`) |
| `browser_smoke`: 0 запросов к PostHog до согласия и при `Not now` | **PASS** | `owner_verified` | Скриншот Chrome DevTools Network (фильтр `posthog` — 0 запросов) |
| `browser_smoke`: `Allow` → `calculator_visit`, `Calculate` → `own_calculation_completed`, `Load example` + `Calculate` → `example_calculation_completed` | **PASS** | `owner_verified` | Скриншот `POST https://eu.i.posthog.com/i/v0/e/` (`200 OK`) и JSON payload всех событий |
| `browser_smoke`: перезагрузка прямого URL сохраняет `distinct_id`, сам reload расчёт не создаёт | **PASS** | `owner_verified` | Событие `06f24c7b-b170-4c37-bb07-3b386867e36a` (`calculator_visit`) с тем же `distinct_id` |
| `browser_smoke`: `Stop usage measurement` прекращает последующие отправки | **PASS** | `owner_verified` | Подтверждено владельцем при повторном расчёте после `Stop usage measurement` |
| Отсутствие Microsoft Clarity на `/tools/payday-balance/` и `/research/cash-timing/` | **PASS** | `agent_verified` & `owner_verified` | Fail-closed `routeGate.ts` и отсутствие `clarity.ms/tag` в экспортированном HTML и Network |
| Сверка настроек облака (`Discard client IP data=true`, `GeoIP=false`, `3 months retention`, `UTC`) | **PASS** | `owner_verified` | Зафиксировано в `cash-timing-posthog-eu-setup-2026-11-18.yaml` от 2026-11-18 |
| Финальная сборка `Production Candidate` (`ENABLED=true`, `ALLOW_NON_PROD=false`) + SHA-256 CSP | **PASS** | `agent_verified` | `npm run build` → 22/22 маршрутов, 8 SHA-256 CSP-хешей, `allowNonProductionOrigin:!1` |
| Реальный возврат на следующий UTC-день (`D+1`) в живом браузере | **NOT_YET_OBSERVABLE** | — | Не блокирует выпуск; проверяется отдельно на следующий UTC-день по чеклисту в разделе 7 |

---

## 3. Изменённые файлы, команды, `HEAD` и состояние репозитория

- **Текущий коммит (`HEAD`):** `6a3f503bf0b99a4293156edd1bc18bc62caa508e`
- **Предыдущий отчёт:** `docs/payday-balance-posthog-activation-report.md` сохранён без перезаписи.
- **Состояние рабочего дерева (`git status --short`, без автокоммита согласно заданию):**
  - `M public/tools/payday-balance/app.js` — привязка кнопки `#allow-metrics-settings-btn` в блоке `Usage privacy & data notice` и сброс флага `visit` при `Stop usage measurement`.
  - `M public/tools/payday-balance/telemetry.js` — снята блокировка баннера согласия по заголовку браузера `Do Not Track`, чтобы явное согласие пользователя работало во всех профилях Chrome.
  - `M src/app/tools/payday-balance/PaydayBalanceCalculatorClient.tsx` — добавлена кнопка `Allow usage measurement` (`#allow-metrics-settings-btn`) в блок `Usage privacy & data notice` и обновлён текст 3-месячного хранения событий в PostHog EU.
  - `M src/app/privacy-policy/page.tsx` — в разделе 7 описана изоляция финансовых страниц от Clarity и 3-месячная политика хранения событий PostHog EU.
  - `M docs/payday-balance-posthog-eu-setup.md` — обновлены настройки проекта `356654`, политика хранения (3 месяца + ежемесячная очистка) и формула пересечения для Activation.
  - `M backend/cash_timing_metrics/tests/test_frontend_contract.js` — добавлены контрактные тесты для `#allow-metrics-settings-btn`, mock-часов дня `D` и `D+1`, retry при `429` с тем же `uuid`, 90-дневного TTL и синхронизации отзыва.
  - `?? docs/payday-balance-posthog-activation-report.md`
  - `?? docs/payday-balance-posthog-enable-smoke-report.md`
- **Локальный `.env.local` (игнорируется git через `.gitignore:4:.env*.local`):**
  - `NEXT_PUBLIC_POSTHOG_PAYDAY_TOKEN=phc_...` (публичный токен проекта `356654`)
  - `NEXT_PUBLIC_POSTHOG_PAYDAY_ENABLED=true`
  - `NEXT_PUBLIC_POSTHOG_PAYDAY_ALLOW_NON_PROD=false`

---

## 4. Live Event IDs, реестр тестовых `distinct_id` и статус `cleanup`

- **Зафиксированные live-события (`owner_verified`, HTTP `200 OK` на `https://eu.i.posthog.com/i/v0/e/`):**
  1. `calculator_visit`
     - `timestamp`: `2026-11-22T15:42:28.154Z`
     - `uuid`: `79a44473-e1c0-4e26-bc4b-f5aab1e55648`
     - `distinct_id`: `4000b5d0-a095-4c62-80c9-088e8f140002`
     - `properties`: `{"$process_person_profile":false,"schema_version":3,"tool":"payday_balance","first_source":"direct_or_unknown","visit_source":"direct_or_unknown","campaign":"none","content":"none"}`
  2. `own_calculation_completed`
     - `timestamp`: `2026-11-22T15:43:23.065Z`
     - `uuid`: `a9bc5f68-ac20-4bd5-ac4c-b3e86b84048d`
     - `distinct_id`: `4000b5d0-a095-4c62-80c9-088e8f140002`
     - `properties`: `{"$process_person_profile":false,"schema_version":3,"tool":"payday_balance","first_source":"direct_or_unknown","visit_source":"direct_or_unknown","campaign":"none","content":"none"}`
  3. `example_calculation_completed`
     - `timestamp`: `2026-11-22T15:44:15.814Z`
     - `uuid`: `b473d4df-296f-49ba-bf9a-920b2135d0ce`
     - `distinct_id`: `4000b5d0-a095-4c62-80c9-088e8f140002`
     - `properties`: `{"$process_person_profile":false,"schema_version":3,"tool":"payday_balance","first_source":"direct_or_unknown","visit_source":"direct_or_unknown","campaign":"none","content":"none"}`
  4. `calculator_visit` (при перезагрузке прямого URL — тот же `distinct_id` сохранён, лишнего события расчёта от reload нет)
     - `timestamp`: `2026-11-22T15:44:33.638Z`
     - `uuid`: `06f24c7b-b170-4c37-bb07-3b386867e36a`
     - `distinct_id`: `4000b5d0-a095-4c62-80c9-088e8f140002`
     - `properties`: `{"$process_person_profile":false,"schema_version":3,"tool":"payday_balance","first_source":"direct_or_unknown","visit_source":"direct_or_unknown","campaign":"none","content":"none"}`
- **Реестр тестовых `distinct_id` для исключения из всех продуктовых отчётов:**
  - `4000b5d0-a095-4c62-80c9-088e8f140002` (локальный smoke-тест от `2026-11-22`)
- **Обязательный event-level фильтр для всех продуктовых инсайтов и Dashboard в PostHog EU (`project 356654`):**
  ```sql
  properties.schema_version = 3
  AND properties.tool = 'payday_balance'
  AND distinct_id NOT IN ('4000b5d0-a095-4c62-80c9-088e8f140002')
  ```
  *(Не использовать фильтрацию только по person-когортам, так как события отправляются с `$process_person_profile: false`).*
- **Статус очистки (`cleanup`):** **`CLEANUP_PENDING`** — тестовый `distinct_id` `4000b5d0-a095-4c62-80c9-088e8f140002` зафиксирован для исключения из всех продуктовых инсайтов.

---

## 5. Параметры финального артефакта `out/` (`Production Candidate` — `READY_TO_UPLOAD`)

- **Тип артефакта:** **`Production Candidate` (`READY_TO_UPLOAD`)**
- **Путь к каталогу:** `C:\Work\Projects\kf-software-site\out`
- **Время сборки (UTC):** `2026-11-22T15:50:51Z`
- **Вшитая конфигурация в `out/_next/static/chunks/app/tools/payday-balance/page-a4c26d1950a463a3.js`:**
  ```js
  enabled:!0,publicProjectToken:"phc_<REDACTED>",allowNonProductionOrigin:!1
  ```
  *(При открытии этого финального экспорта на `localhost`/`127.0.0.1` отправка событий автоматически заблокирована origin-гардом `allowNonProductionOrigin: false`; отправка разрешена только на `https://kf-software.com`).*
- **SHA-256 контрольные суммы файлов:**
  - `out/tools/payday-balance/index.html`: `7FB60688D65EED6257A36755249AF47248717CF5FE0FC40DEF9BC931AB3A1BA2`
  - `out/tools/payday-balance/telemetry.js`: `09197C3C4BB47B6ECCA95CEFCE9F1823749E2295AA45FEC6D5BD251580E221EF`
  - `out/_next/static/chunks/app/tools/payday-balance/page-a4c26d1950a463a3.js`: `AA22DDAA7AFE4A1FCF1AFF9B72E8F9F9A44D8418CBE33832F427B2656E8B95E6`
- **Статус локального тестового сервера:** **Остановлен** (`PORT_8123_LISTENING=False`).

---

## 6. Инструкция для владельца по загрузке на Hostido и откату (Rollback)

### Выгрузка на Hostido
1. Сохраните резервную копию предыдущего рабочего экспорта для быстрого отката.
2. Загрузите полное содержимое каталога `C:\Work\Projects\kf-software-site\out` на Hostido обычным способом (включая обновлённый `tools/payday-balance/index.html`, `privacy-policy/index.html` и все чанки `_next/static/`). Файл `.env.local` на хостинг **не загружать**.
3. После выгрузки откройте `https://kf-software.com/tools/payday-balance/?src=pinterest&campaign=cash_timing_v1&content=p02` в новом чистом профиле браузера:
   - убедитесь, что до согласия отправок к PostHog **0**;
   - нажмите **Allow usage measurement**, запишите `Usage reference (browser UUID)` и выполните один вымышленный расчёт (**Calculate**);
   - убедитесь, что `calculator_visit` и `own_calculation_completed` появились в [PostHog EU Activity проекта 356654](https://eu.posthog.com/project/356654/activity) с `first_source: "pinterest"`, `campaign: "cash_timing_v1"`, `content: "p02"` и без финансовых данных;
   - добавьте этот новый проверочный `distinct_id` (вместе с `4000b5d0-a095-4c62-80c9-088e8f140002`) в фильтр исключений `distinct_id NOT IN (...)` во всех продуктовых инсайтах.
4. Только после проверки опубликованного сайта статус переходит в `LIVE_VERIFIED`.

### Инструкция отката (Rollback)
Изменение переменных окружения только на хостинге не отключает аналитику в статическом бандле Next.js. Для отката:
1. В `.env.local` установите:
   ```dotenv
   NEXT_PUBLIC_POSTHOG_PAYDAY_ENABLED=false
   NEXT_PUBLIC_POSTHOG_PAYDAY_ALLOW_NON_PROD=false
   ```
2. Выполните `npm run build`.
3. Загрузите новый `out/` на Hostido (либо восстановите сохранённую резервную копию предыдущего `out/`).

---

## 7. Чеклист отдельной проверки реального возврата на следующий UTC-день (`NOT_YET_OBSERVABLE`)

Не блокирует выгрузку релиза:
1. В день `D` откройте опубликованный калькулятор в отдельном тестовом профиле браузера, разрешите измерение (`Allow usage measurement`), запишите `Usage reference (distinct_id)` и выполните один валидный расчёт (`own_calculation_completed`). **Не нажимайте** `Stop usage measurement` и не меняйте системные часы ОС.
2. На следующий календарный день по UTC (`D+1`) откройте калькулятор в том же профиле и выполните новый расчёт (`own_calculation_completed`).
3. Проверьте в PostHog EU Activity, что новое событие `own_calculation_completed` пришло с тем же `distinct_id` и сохранённым `first_source` в новый UTC-день (визит `calculator_visit` без расчёта полезным возвратом не считается). Добавьте этот тестовый `distinct_id` в список исключений `distinct_id NOT IN (...)`.

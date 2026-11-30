# BUG-001: Сортування за ціною не працює для problem_user

| Поле | Значення |
|------|----------|
| **Сайт** | https://www.saucedemo.com |
| **Серйозність** | Medium |
| **Пріоритет** | Medium |
| **Дата виявлення** | 30.11.2026 |
| **Середовище** | Windows, Playwright, Chromium / Firefox / WebKit |
| **Користувач** | `problem_user` / `secret_sauce` |
| **Пов'язаний тест** | TC9 (`tests/saucedemo.spec.js`) |

## Кроки відтворення

1. Відкрити https://www.saucedemo.com.
2. Увійти як `problem_user` з паролем `secret_sauce`.
3. На сторінці Products відкрити випадний список сортування.
4. Вибрати «Price (low to high)».

## Очікуваний результат

Товари на сторінці переставляються в порядку зростання ціни (від найдешевшого до найдорожчого).

## Фактичний результат

Порядок товарів не відповідає сортуванню за зростанням ціни. Автотест TC9 падає на перевірці порядку цін:

```
    Error Context: test-results\saucedemo-Каталог-TC9-сорт-99787-ю-problem-user---пошук-багу-webkit\error-context.md

  3 failed
    [chromium] › tests\saucedemo.spec.js:72:3 › Каталог › TC9: сортування за ціною (problem_user) - пошук багу 
    [firefox] › tests\saucedemo.spec.js:72:3 › Каталог › TC9: сортування за ціною (problem_user) - пошук багу 
    [webkit] › tests\saucedemo.spec.js:72:3 › Каталог › TC9: сортування за ціною (problem_user) - пошук багу 
```

## Додаткова інформація

- Дефект відтворюється в усіх трьох браузерах (Chromium, Firefox, WebKit), тобто проблема на стороні сайту, а не конкретного браузера.
- Для `standard_user` той самий сценарій (TC6) проходить успішно, тобто дефект стосується саме `problem_user`.

## Вкладення

- `screenshots/report-overview-2.png`: загальний список тестів 1 частина разом з помилкою TC9
- `screenshots/report-overview-2.png`: загальний список тестів 2 частина

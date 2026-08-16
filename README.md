# Конвертер цветов из HEX в RGB

Домашнее задание Netology AHJ, тема «Работа с формами» — [задание hex2rgb](https://github.com/netology-code/ra16-homeworks/tree/ra-new/forms/hex2rgb).

Контролируемый React-компонент: поле ввода принимает HEX-код цвета, после ввода всех 7 символов (включая `#`) конвертер показывает представление цвета в формате RGB и меняет фон страницы на введённый цвет. Если код некорректный — выводится сообщение об ошибке, а фон остаётся прежним.

## Стек

- React 19 + TypeScript
- Vite

## Запуск локально

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
```

## Деплой

Автоматический деплой на GitHub Pages настроен через GitHub Actions (`.github/workflows/deploy.yml`) при пуше в `main`.

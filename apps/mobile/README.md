# Сейчас для Android и iOS

Flutter-клиент для личных чатов, групп и временных комнат встреч. Все команды на этой странице выполняются в `apps/mobile`. Для воспроизведения сборки CI используйте Flutter 3.44.0.

## Локальная демоверсия

```sh
flutter pub get
flutter run --dart-define=APP_ENV=development --dart-define=DEMO_MODE=true
```

Введите код `123456`. Данные для демонстрации предоставляет [локальный обработчик запросов](lib/core/network/demo_api_interceptor.dart). История и черновики сохраняются на устройстве.

## Подключение к серверу

Запустите [сервисы разработки](../../docs/local-development.md) и отключите деморежим в клиенте. Для Android Emulator адрес компьютера — `10.0.2.2`, для iOS Simulator — `127.0.0.1`. На физическом устройстве задайте `API_BASE_URL` и `WS_BASE_URL` через `--dart-define`.

## Проверки

```sh
dart format --output=none --set-exit-if-changed lib test
flutter analyze
flutter test
```

[Тесты](test) охватывают вход, переписку, локальное хранение и обработку событий. Перед обновлением эталонного изображения проверьте визуальные изменения в теме и общих компонентах.

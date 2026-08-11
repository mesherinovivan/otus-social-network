### Предоставить отчет в свободной форме о проделанной работе.
1. При добавлении реплик и логики чтение с реплик запись на primary особого увеличения в производительности не заметил
так как нагрузки на запись нет и реплики запускаются на той же машине, что и primary.
**Отчеты** по тестированию можно посмотреть тут social/perf_test/Нагрузочное репликация

2. Реализовал тест на нагрузку на запись, kill primary и проверку потерь, потерь не было после переключения. 

### Проверка потерь транзакций при failover

Нагрузчик выполняет регистрации в заданном количестве потоков, раз в секунду
выводит общий и успешный RPS и сохраняет каждый подтверждённый API `user_id` в
JSONL-журнал. По умолчанию он работает до `Ctrl+C`:

```bash
uv run python scripts/registration_load.py load \
  --workers 16 \
  --report /tmp/failover-registration.jsonl \
  --overwrite
```

В другом терминале остановить primary. Для имитации аварии можно использовать
`SIGKILL`; для штатной остановки — `docker compose stop db`:

```bash
docker compose -f docker-compose-sync.yml kill --signal SIGKILL db
```

После остановки primary завершить нагрузчик через `Ctrl+C`, выполнить failover и
запомнить выведенное имя нового primary:

```bash
./scripts/postgres_failover.sh
```

Проверить на новом primary наличие всех регистраций, для которых API успел
вернуть `201 Created` (пример для `db-replica-1`):

```bash
uv run python scripts/registration_load.py verify \
  --report /tmp/failover-registration.jsonl \
  --primary-service db-replica-1
```

Результат содержит `confirmed_by_api`, `found_on_new_primary` и
`lost_transactions`. Нулевое значение `lost_transactions` означает, что все
подтверждённые транзакции и связанные анкеты сохранились. ID отсутствующих
записей сохраняются рядом с журналом в файле `*.missing.txt`.

Для автоматического завершения нагрузки вместо `Ctrl+C` можно передать
`--duration 60`. Полная статистика также сохраняется в `*.summary.json`.
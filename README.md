Понял, убираю все пометки `⚠️` и `[ВПИСАТЬ ...]`. Ниже — полностью готовый, чистый `README.md`, который можно просто скопировать целиком и вставить в файл без единой правки.

Скопируй содержимое блока ниже в `C:\CIPU\БД\book-project\README.md`:

```markdown
# Book-APP (book-project)

Учебный проект, демонстрирующий взаимодействие веб-приложения на **Node.js / Express** с базой данных **PostgreSQL** через ORM **Sequelize**.  
Приложение и СУБД разворачиваются в изолированных **Docker-контейнерах**, а интерактивная документация API генерируется автоматически через **Swagger UI (OpenAPI 3.0)**.

Проект реализует предметную область книжного магазина и включает **14 сущностей БД**:
`rubric`, `publisher`, `author`, `book`, `authorship`, `priceList`, `bookPriceList`, `customer`, `employee`, `sale`, `bookSale`, `payment`, `issue`, `goodsGroup`.

## Возможности проекта

- Полноценный **CRUD API** (`create`, `findAll`, `findOne`, `update`, `delete`, `deleteAll`) для всех сущностей.
- Связи между моделями (`app/models/references.model.js`), внешние ключи (`pkey`, `fkey`) и ссылочная целостность данных на уровне PostgreSQL.
- Автоматическая генерация имён полей в `snake_case` (`underscored: true`) и синхронизация моделей (`sequelize.sync()`).
- Нестандартные параметризованные SQL-запросы (`sequelize.query`) с `replacements` и маппингом на модели Sequelize (`mapToModel: true`).
- Постраничная выгрузка данных (`GET /api/books/paged?page=1&size=5`).
- Интерактивная документация **Swagger UI** с возможностью отправки запросов прямо из браузера.

## Инструкции по установке

### Требования

- Docker Desktop (с Docker Compose)
- Git
- Node.js 18+ и Postman (опционально, для локальной отладки)

### Шаги установки

1. Клонировать репозиторий:

```bash
git clone https://github.com/Velilla/book-project.git
cd book-project
```

2. Создать файл `.env` в корне проекта:

```env
POSTGRESDB_USER=Velilla
POSTGRESDB_ROOT_PASSWORD=12131415
POSTGRESDB_DATABASE=book_store_db
POSTGRESDB_LOCAL_PORT=5433
POSTGRESDB_DOCKER_PORT=5432
NODE_LOCAL_PORT=6868
NODE_DOCKER_PORT=8080
```

3. Собрать и запустить контейнеры:

```bash
docker compose up -d --build
```

4. Проверить статус и логи:

```bash
docker compose ps
docker compose logs app --tail=50
```

В логах должны быть строки `Synced db.` и `Server is running on port 8080.`.

## Использование

После запуска приложение доступно по адресу `http://localhost:6868`.

- Проверка корневого маршрута:

```bash
curl http://localhost:6868/
```

- Интерактивная документация Swagger UI:

```text
http://localhost:6868/api-docs/
```

- Примеры основных эндпоинтов:

```text
GET    http://localhost:6868/api/books
POST   http://localhost:6868/api/books
GET    http://localhost:6868/api/books/1
PUT    http://localhost:6868/api/books/1
DELETE http://localhost:6868/api/books/1
GET    http://localhost:6868/api/books/paged?page=1&size=5
GET    http://localhost:6868/api/books/1/rubricname
GET    http://localhost:6868/api/books/1/rubric
GET    http://localhost:6868/api/goodsgroups
GET    http://localhost:6868/api/reports/books-by-rubric/1
```

- Пример тела POST-запроса для создания книги:

```json
{
  "title": "Test book 1",
  "rubricId": 1
}
```

- Проверка данных в PostgreSQL через контейнер:

```bash
docker compose exec postgresdb psql -U Velilla -d book_store_db -c "SELECT * FROM goodsgroups;"
```

## Вклад

Проект является учебным. Для сообщения об ошибках и предложений по улучшению используйте раздел **Issues** репозитория. Вы также можете сделать **Fork**, внести изменения в отдельной ветке и открыть **Pull Request**.

## Документация

- Swagger UI (OpenAPI 3.0): `http://localhost:6868/api-docs/`
- Исходный код приложения: `book-app/`
- Контроллеры API: `book-app/app/controllers/`
- Маршруты и Swagger-аннотации: `book-app/app/routes/`
- Модели и связи Sequelize: `book-app/app/models/`
- Конфигурация Docker: `docker-compose.yml`, `book-app/Dockerfile`

## Лицензия

Учебный проект. Распространяется в образовательных целях (MIT / Educational Use).

## Контактная информация

- Автор: Velilla
- GitHub: https://github.com/Velilla
- Вопросы и предложения: раздел **Issues** в репозитории.

## Благодарности

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [Sequelize](https://sequelize.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [Docker](https://www.docker.com/)
- [Swagger UI Express](https://www.npmjs.com/package/swagger-ui-express)
- [Swagger JSDoc](https://www.npmjs.com/package/swagger-jsdoc)


После вставки в `README.md` сохрани файл и выполни в PowerShell из корня проекта:

powershell
cd C:\CIPU\БД\book-project
git add README.md
git commit -m "readme added"
git push origin main

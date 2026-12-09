const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  operatorsAliases: false,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// 1. Инициализация всех моделей
db.rubric = require("./rubric.model.js")(sequelize, Sequelize);
db.publisher = require("./publisher.model.js")(sequelize, Sequelize);
db.author = require("./author.model.js")(sequelize, Sequelize);
db.book = require("./book.model.js")(sequelize, Sequelize);
db.authorship = require("./authorship.model.js")(sequelize, Sequelize);
db.priceList = require("./price-list.model.js")(sequelize, Sequelize);
db.bookPriceList = require("./book-price-list.model.js")(sequelize, Sequelize);
db.customer = require("./customer.model.js")(sequelize, Sequelize);
db.employee = require("./employee.model.js")(sequelize, Sequelize);
db.sale = require("./sale.model.js")(sequelize, Sequelize);
db.bookSale = require("./book-sale.model.js")(sequelize, Sequelize);
db.payment = require("./payment.model.js")(sequelize, Sequelize);
db.issue = require("./issue.model.js")(sequelize, Sequelize);


// 2. Настройка связей (Ассоциаций)

// Самосвязь Рубрики (Баз. код рубрики)
db.rubric.hasMany(db.rubric, { as: "subRubrics", foreignKey: "baseRubricId" });
db.rubric.belongsTo(db.rubric, { as: "parentRubric", foreignKey: "baseRubricId" });

// Издательство -> Книги
db.publisher.hasMany(db.book, { foreignKey: "publisherId" });
db.book.belongsTo(db.publisher, { foreignKey: "publisherId" });

// Рубрика -> Книги
db.rubric.hasMany(db.book, { foreignKey: "rubricId" });
db.book.belongsTo(db.rubric, { foreignKey: "rubricId" });

// Книги <-> Авторы (через Авторство)
db.book.belongsToMany(db.author, { through: db.authorship, foreignKey: "bookId" });
db.author.belongsToMany(db.book, { through: db.authorship, foreignKey: "authorId" });

// Список цен -> Книга в списке цен
db.priceList.hasMany(db.bookPriceList, { foreignKey: "priceListId" });
db.bookPriceList.belongsTo(db.priceList, { foreignKey: "priceListId" });

// Книга -> Книга в списке цен
db.book.hasMany(db.bookPriceList, { foreignKey: "bookId" });
db.bookPriceList.belongsTo(db.book, { foreignKey: "bookId" });

// Покупатель -> Продажи
db.customer.hasMany(db.sale, { foreignKey: "customerId" });
db.sale.belongsTo(db.customer, { foreignKey: "customerId" });

// Сотрудник (Продавец) -> Продажи
db.employee.hasMany(db.sale, { as: "salesAsSeller", foreignKey: "sellerId" });
db.sale.belongsTo(db.employee, { as: "seller", foreignKey: "sellerId" });

// Список цен -> Продажи
db.priceList.hasMany(db.sale, { foreignKey: "priceListId" });
db.sale.belongsTo(db.priceList, { foreignKey: "priceListId" });

// Продажа -> Книга в продаже
db.sale.hasMany(db.bookSale, { foreignKey: "saleId" });
db.bookSale.belongsTo(db.sale, { foreignKey: "saleId" });

// Книга -> Книга в продаже
db.book.hasMany(db.bookSale, { foreignKey: "bookId" });
db.bookSale.belongsTo(db.book, { foreignKey: "bookId" });

// Продажа -> Оплата (Связь 1:1 или 1:0..1)
db.sale.hasOne(db.payment, { foreignKey: "saleId" });
db.payment.belongsTo(db.sale, { foreignKey: "saleId" });

// Сотрудник (Кассир) -> Оплаты
db.employee.hasMany(db.payment, { as: "paymentsAsCashier", foreignKey: "cashierId" });
db.payment.belongsTo(db.employee, { as: "cashier", foreignKey: "cashierId" });

// Продажа -> Выдача (Связь 1:1 или 1:0..1)
db.sale.hasOne(db.issue, { foreignKey: "saleId" });
db.issue.belongsTo(db.sale, { foreignKey: "saleId" });

// Сотрудник (Контролер) -> Выдачи
db.employee.hasMany(db.issue, { as: "issuesAsController", foreignKey: "controllerId" });
db.issue.belongsTo(db.employee, { as: "controller", foreignKey: "controllerId" });

require('./references.model.js')(db);
module.exports = db;
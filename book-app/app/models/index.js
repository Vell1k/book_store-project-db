const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  operatorsAliases: false,
  define: {
    underscored: true,
  },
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
db.goodsGroup = require("./goodsgroup.model.js")(sequelize, Sequelize);
// 2. Вызов файла со связями (все hasMany, belongsTo и т.д. теперь ТОЛЬКО там)
require('./references.model.js')(db);


// 3. Экспорт объекта базы данных
module.exports = db;
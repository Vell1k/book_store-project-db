module.exports = (db) => {
  // 1. R1: Рубрика <-> Рубрика (Самосвязь)
  db.rubric.hasMany(db.rubric, { as: "subRubrics", foreignKey: "baseRubricId" });
  db.rubric.belongsTo(db.rubric, { as: "parentRubric", foreignKey: "baseRubricId" });

  // 2. R2: Рубрика -> Книга
  db.rubric.hasMany(db.book, { foreignKey: "rubricId" });
  db.book.belongsTo(db.rubric, { foreignKey: "rubricId" });

  // 3. R8: Издательство -> Книга
  db.publisher.hasMany(db.book, { foreignKey: "publisherId" });
  db.book.belongsTo(db.publisher, { foreignKey: "publisherId" });

  // 4. R9, R10: Книга <-> Автор (Многие-ко-многим через таблицу authorship)
  db.book.belongsToMany(db.author, { through: db.authorship, foreignKey: "bookId" });
  db.author.belongsToMany(db.book, { through: db.authorship, foreignKey: "authorId" });

  // 5. R6: Список цен -> Книга в списке цен
  db.priceList.hasMany(db.bookPriceList, { foreignKey: "priceListId" });
  db.bookPriceList.belongsTo(db.priceList, { foreignKey: "priceListId" });

  // 6. R3, R4: Книга -> Книга в списке цен
  db.book.hasMany(db.bookPriceList, { foreignKey: "bookId" });
  db.bookPriceList.belongsTo(db.book, { foreignKey: "bookId" });

  // 7. R11: Покупатель -> Продажа
  db.customer.hasMany(db.sale, { foreignKey: "customerId" });
  db.sale.belongsTo(db.customer, { foreignKey: "customerId" });

  // 8. R12: Сотрудник (Продавец) -> Продажа
  db.employee.hasMany(db.sale, { as: "salesAsSeller", foreignKey: "sellerId" });
  db.sale.belongsTo(db.employee, { as: "seller", foreignKey: "sellerId" });

  // 9. R5: Список цен -> Продажа
  db.priceList.hasMany(db.sale, { foreignKey: "priceListId" });
  db.sale.belongsTo(db.priceList, { foreignKey: "priceListId" });

  // 10. R7: Продажа -> Книга в продаже
  db.sale.hasMany(db.bookSale, { foreignKey: "saleId" });
  db.bookSale.belongsTo(db.sale, { foreignKey: "saleId" });

  // 11. R4: Книга -> Книга в продаже (на схеме связь от Книги к Книге в продаже)
  db.book.hasMany(db.bookSale, { foreignKey: "bookId" });
  db.bookSale.belongsTo(db.book, { foreignKey: "bookId" });

  // 12. R13: Продажа -> Оплата (Связь 1 к 0..1)
  db.sale.hasOne(db.payment, { foreignKey: "saleId" });
  db.payment.belongsTo(db.sale, { foreignKey: "saleId" });

  // 13. R14: Сотрудник (Кассир) -> Оплата
  db.employee.hasMany(db.payment, { as: "paymentsAsCashier", foreignKey: "cashierId" });
  db.payment.belongsTo(db.employee, { as: "cashier", foreignKey: "cashierId" });

  // 14. R15: Продажа -> Выдача (Связь 1 к 0..1)
  db.sale.hasOne(db.issue, { foreignKey: "saleId" });
  db.issue.belongsTo(db.sale, { foreignKey: "saleId" });

  // 15. R16: Сотрудник (Контролер) -> Выдача
  db.employee.hasMany(db.issue, { as: "issuesAsController", foreignKey: "controllerId" });
  db.issue.belongsTo(db.employee, { as: "controller", foreignKey: "controllerId" });
};
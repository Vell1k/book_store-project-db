const fs = require("fs");
const path = require("path");

const routesDir = path.join(__dirname, "app", "routes");

const entities = [
  { file: "goodsgroup",    route: "goodsgroups",    tag: "GoodsGroups",    label: "GoodsGroup" },
  { file: "rubric",        route: "rubrics",        tag: "Rubrics",        label: "Rubric" },
  { file: "publisher",     route: "publishers",     tag: "Publishers",     label: "Publisher" },
  { file: "author",        route: "authors",        tag: "Authors",        label: "Author" },
  { file: "authorship",    route: "authorships",    tag: "Authorships",    label: "Authorship" },
  { file: "pricelist",     route: "pricelists",     tag: "PriceLists",     label: "PriceList" },
  { file: "bookpricelist", route: "bookpricelists", tag: "BookPriceLists", label: "BookPriceList" },
  { file: "customer",      route: "customers",      tag: "Customers",      label: "Customer" },
  { file: "employee",      route: "employees",      tag: "Employees",      label: "Employee" },
  { file: "sale",          route: "sales",          tag: "Sales",          label: "Sale" },
  { file: "booksale",      route: "booksales",      tag: "BookSales",      label: "BookSale" },
  { file: "payment",       route: "payments",       tag: "Payments",       label: "Payment" },
  { file: "issue",         route: "issues",         tag: "Issues",         label: "Issue" },
  { file: "book",          route: "books",          tag: "Books",          label: "Book" }
];

const makeSwaggerBlock = (route, tag, label) => `/**
 * @swagger
 * /api/${route}:
 *   post:
 *     summary: Create ${label}
 *     tags: [${tag}]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: ${label} created
 *   get:
 *     summary: List all ${label}
 *     tags: [${tag}]
 *     responses:
 *       200:
 *         description: List of ${label}
 *   delete:
 *     summary: Delete all ${label}
 *     tags: [${tag}]
 *     responses:
 *       200:
 *         description: All ${label} deleted
 * /api/${route}/{id}:
 *   get:
 *     summary: Get ${label} by id
 *     tags: [${tag}]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: ${label} found
 *   put:
 *     summary: Update ${label} by id
 *     tags: [${tag}]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: ${label} updated
 *   delete:
 *     summary: Delete ${label} by id
 *     tags: [${tag}]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: ${label} deleted
 */
`;

entities.forEach(e => {
  const filePath = path.join(routesDir, `${e.file}.routes.js`);
  if (!fs.existsSync(filePath)) {
    console.log(`SKIP (not found): ${e.file}.routes.js`);
    return;
  }
  let content = fs.readFileSync(filePath, "utf8");
  if (content.includes("@swagger")) {
    console.log(`SKIP (already has @swagger): ${e.file}.routes.js`);
    return;
  }
  const pos = content.indexOf("module.exports");
  if (pos === -1) {
    console.log(`SKIP (no module.exports): ${e.file}.routes.js`);
    return;
  }
  content = content.slice(0, pos) + makeSwaggerBlock(e.route, e.tag, e.label) + "\n" + content.slice(pos);
  fs.writeFileSync(filePath, content, "utf8");
  console.log(`Updated: ${e.file}.routes.js`);
});

// Отдельно report.routes.js (если создавался в ЛР 12)
const reportPath = path.join(routesDir, "report.routes.js");
if (fs.existsSync(reportPath)) {
  let content = fs.readFileSync(reportPath, "utf8");
  if (!content.includes("@swagger")) {
    const reportBlock = `/**
 * @swagger
 * /api/reports/books-by-rubric/{rubricId}:
 *   get:
 *     summary: Get books by rubric id
 *     tags: [Reports]
 *     parameters:
 *       - in: path
 *         name: rubricId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of books
 * /api/reports/books-by-author/{authorId}:
 *   get:
 *     summary: Get books by author id
 *     tags: [Reports]
 *     parameters:
 *       - in: path
 *         name: authorId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of books
 * /api/reports/books-by-publisher/{publisherId}:
 *   get:
 *     summary: Get books by publisher id
 *     tags: [Reports]
 *     parameters:
 *       - in: path
 *         name: publisherId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of books
 * /api/reports/goodsgroup-parent/{id}:
 *   get:
 *     summary: Get parent goods group by child id
 *     tags: [Reports]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Parent goods group
 * /api/reports/goodsgroup-name/{id}:
 *   get:
 *     summary: Get goods group name by id
 *     tags: [Reports]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Goods group name
 * /api/reports/employee-by-payment/{paymentId}:
 *   get:
 *     summary: Get employee by payment id
 *     tags: [Reports]
 *     parameters:
 *       - in: path
 *         name: paymentId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Employee object
 */
`;
    content = content.slice(0, content.indexOf("module.exports")) + reportBlock + "\n" + content.slice(content.indexOf("module.exports"));
    fs.writeFileSync(reportPath, content, "utf8");
    console.log("Updated: report.routes.js");
  }
}
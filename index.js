import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import { title } from "process";

const app = express();
const port = 3001;

const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "permalist",
  password: "hfud503fkmms65@fjds",
  port: 4001,
});

db.connect();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

let items = [
  { id: 1, title: "Buy milk" },
  { id: 2, title: "Finish homework" },
  { id: 3, title: "Code" },
];

app.get("/", async (req, res) => {
  items = await db.query("SELECT * FROM items");
  // console.log(items);
  res.render("index.ejs", {
    listTitle: "Today",
    listItems: items.rows,
  });
});

app.post("/add", async (req, res) => {
  const item = req.body.newItem;
  console.log(item);
  // items.push({ title: item });
  await db.query(`INSERT INTO items(title) VALUES('${item}')`);
  res.redirect("/");
});

app.post("/edit", async (req, res) => {
  const editItem = req.body;
  // console.log(editItem);
  await db.query(
    `UPDATE items SET title='${editItem.updatedItemTitle}' WHERE id=${+editItem.updatedItemId}`
  );
  res.redirect("/");
});

app.post("/delete", async (req, res) => {
  const deleteInfo = +req.body.deleteItemId;
  console.log(deleteInfo);
  await db.query(`DELETE FROM items WHERE id=${deleteInfo}`);
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server running on port http://localhost:${port}`);
});

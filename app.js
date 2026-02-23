const express = require("express");
const app = express();
const path = require("node:path");
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date().toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    }),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date().toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    })
  },
];

app.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", messages: messages });
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});

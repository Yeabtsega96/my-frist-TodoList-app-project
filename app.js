const express = require("express");
const mongoose = require("mongoose");
const taskRouter = require("./routes/taskRouter");

const app = express();

//middle ware
// ejs view engine
app.set("view engine", "ejs");
// make static folder 'public'
app.use(express.static("public"));
// parse form data
app.use(express.urlencoded({ extended: true }));


const dbURL =
  "mongodb+srv://yeabu:test1234@mycluster.hrnruzs.mongodb.net/todoDB?retryWrites=true&w=majority";

// connect to DB
mongoose
  .connect(dbURL)
  .then((result) => {
    console.log("connected to database todoDB");

    // listine for the port 3000
    app.listen(3000, () => {
      console.log("Server is running on http://localhost:3000");
    });
  })
  .catch((err) => {
    console.log(err);
  });

app.get("/", (req, res) => {
  res.redirect("/tasks");
});

// get request to about page
app.get("/about", (req, res) => {
  res.render("about");
});

// get request to contact-us page
app.get("/contact-us", (req, res) => {
  res.render("contact-us");
});

// use routers for '/tasks/' pages
app.use("/tasks", taskRouter);

app.use((req, res) => {
  res.status(404).render("404");
});

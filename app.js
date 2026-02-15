const express = require("express");
const mongoose = require("mongoose");
const Task = require('./models/tasks');

const app = express();

const dbURL =
  "mongodb+srv://yeabu:test1234@mycluster.hrnruzs.mongodb.net/todoDB?retryWrites=true&w=majority";

// connect to DB
mongoose.connect(dbURL).then((result) => {
  console.log("connected to database todoDB");

  // listine for the port 3000
  app.listen(3000, (req, res) => {
    console.log("Server is running on http://localhost:3000");
  });
});

// ejs view engine
app.set("view engine", "ejs");
// make static folder 'public'
app.use(express.static("public"));
// parse form data
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.redirect('/tasks');
})

app.get("/tasks", (req, res) => {
  
  Task.find()
    .sort({ createdAt: -1 })
    .then(result => {
       res.render("index", { tasks: result});
    })
    .catch(err => {
      console.log(err);
    })
});

app.post('/add-task', (req, res) => {
  const task = new Task(req.body);
  task.save()
    .then(result => {
      res.redirect('/');
    })
    .catch(err => {
      console.log(err);
    })
  //console.log(req.body);
})

app.get('/tasks/:id/edit', (req, res) => {
  const id = req.params.id;
  
  Task.findById(id)
    .then(result => {
       res.render('edit-task', { task: result});
    })
    .catch(err => {
      console.log(err);
    })
})

app.post('/tasks/:id', (req, res) => {
  const id= req.params.id;
  Task.findByIdAndUpdate(id, req.body)
    .then(result => {
      res.redirect('/tasks');
    })
})

app.delete('/tasks/:id', (req, res) => {
  const id = req.params.id;
  Task.findByIdAndDelete(id)
    .then(result => {
      res.json( { redirect: '/'});
    })
    .catch(err => {
      console.log(err);
    })
})

app.get("/about", (req, res) => {
  res.render("about");
});

app.get("/contact-us", (req, res) => {
  res.render("contact-us");
});

app.get("/add-task", (req, res) => {
  
  Task.find()
    .sort({ createdAt: -1 })
    .then(result => {
      res.render("add-task", { tasks: result});
    })
    .catch(err => {
      console.log(err)
    })
});

app.use((req, res) => {
  res.status(404).render("404");
});

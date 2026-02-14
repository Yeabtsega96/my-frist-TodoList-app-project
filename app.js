const express = require('express');

const app = express();

// ejs view engine
app.set('view emgine', 'ejs');
// make static folder 'public'
app.use(express.static('public'));

// listine for the port 3000
app.listen(3000, (req, res) => {
  console.log("Server is running on http://localhost:3000");
})

app.get('/', (req, res) => {
  res.render('index');
});

app.get('/about', (req, res) => {
  res.render('about');
});

app.get('/contact-us', (req, res) => {
  res.render('contact-us');
})

app.get('/add-task', (req, res) => {
  res.render('add-task');
})

app.use((req, res) => {
  res.status(404).render('404');
})
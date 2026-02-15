const Task = require('../models/tasks');

// get request to tasks page
const display_all_tasks = (req, res) => {
  
  Task.find()
    .sort({ createdAt: -1 })
    .then(result => {
       res.render("index", { tasks: result});
    })
    .catch(err => {
      console.log(err);
    })
}
// post request to add task
const add_task = (req, res) => {
  const task = new Task(req.body);
  task.save()
    .then(result => {
      res.redirect('/');
    })
    .catch(err => {
      console.log(err);
    })
  //console.log(req.body);
}
// get request to add task
const display_add_task_page = (req, res) => {
  
  Task.find()
    .sort({ createdAt: -1 })
    .then(result => {
      res.render("add-task", { tasks: result});
    })
    .catch(err => {
      console.log(err)
    })
};
// post request to edit
const edit_byId = (req, res) => {
  const id= req.params.id;
  Task.findByIdAndUpdate(id, req.body)
    .then(result => {
      res.redirect('/tasks');
    })
};
// get request to edit page
const display_edit_page = (req, res) => {
  const id = req.params.id;
  
  Task.findById(id)
    .then(result => {
       res.render('edit-task', { task: result});
    })
    .catch(err => {
      console.log(err);
    })
};
//delete request to delete
const delete_byId = (req, res) => {
  const id = req.params.id;
  Task.findByIdAndDelete(id)
    .then(result => {
      res.json( { redirect: '/'});
    })
    .catch(err => {
      console.log(err);
    })
};

module.exports = {
  display_all_tasks,
  add_task,
  display_add_task_page,
  edit_byId,
  display_edit_page,
  delete_byId
};

const express = require('express');
const taskController = require('../controllers/taskController');

const router = express.Router();


// get request to tasks page
router.get("/", taskController.display_all_tasks);
// post request to add task
router.post('/add', taskController.add_task);
// get request to add task
router.get("/add", taskController.display_add_task_page);
// post request to edit
router.post('/:id', taskController.edit_byId);
// get request to edit page
router.get('/:id/edit', taskController.display_edit_page);
//delete request to delete
router.delete('/:id', taskController.delete_byId);

module.exports = router;
const express = require("express");
const router = express.Router();
router.use(express.json());
router.use(express.urlencoded({ extended: true }));

let data = [
  { id: 1, name: "Ezra", designation: "AI Engineer", location: "San Francisco", salary: 145000 },
  { id: 2, name: "Nova", designation: "Cloud Architect", location: "Berlin", salary: 132000 },
  { id: 3, name: "Suzuki", designation: "Product Lead", location: "Tokyo", salary: 158000 }
];


function studentRouter(nav) {
  // Home page
  router.get('/', (req, res) => {
    res.render("home", { title: 'EJS', data, nav });
  });

  // Add form
  router.get('/form', (req, res) => {
    res.render("addemployee", { title: 'form', nav, emp: null });
  });

  // Post: Add new
  router.post('/add', (req, res) => {
    const newId = data.length ? data[data.length - 1].id + 1 : 1;
    const newEntry = {
      id: newId,
      name: req.body.name,
      designation: req.body.designation,
      location: req.body.location,
      salary: parseFloat(req.body.salary)
    };
    data.push(newEntry);
    res.redirect("/basic");
  });

  // Edit form using addstudent.ejs
  router.get('/edit/:id', (req, res) => {
    const emp = data.find(e => e.id == req.params.id);
    res.render("addemployee", { title: 'Edit Form', nav, emp });
  });

  // Update
  router.post('/update/:id', (req, res) => {
    const index = data.findIndex(e => e.id == req.params.id);
    if (index !== -1) {
      data[index] = {
        id: parseInt(req.params.id),
        name: req.body.name,
        designation: req.body.designation,
        location: req.body.location,
        salary: parseFloat(req.body.salary)
      };
    }
    res.redirect("/basic");
  });

 router.get('/delete/:id', (req, res) => {
  const index = data.findIndex(e => e.id == req.params.id);
  if (index !== -1) {
    data.splice(index, 1); 
  }
  res.redirect("/basic");
});

  return router;
}

module.exports = studentRouter;

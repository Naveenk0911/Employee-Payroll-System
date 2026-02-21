const express = require('express');
const app = express();
const mongoose = require('mongoose');
const employees = require('./models/employes');
const path = require("path");
const port = 8000;

const methodOverride=require("method-override");
app.use(methodOverride("_method"));

mongoose.connect("mongodb://localhost:27017/employeePayrollSystem").then(() => {
    console.log("database connected ");
}).catch(() => console.log("databse not connected"));


app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname,"public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, 'views'));

app.get('/',async (req, res) => {
    try{
        const  allEmployes=await employees.find();
    
    res.render("index",{allEmployes});
    // res.json({message:"alll employes",allEmployes});
    }
    catch(err){
        res.status(500).json({message:"error in fetxching all employes"});
    }
});

app.get("/addEmployee", (req, res) => {
    res.render("add");

});
app.post("/addEmployee", async (req, res) => {
    const newEmploye = new employees({

        name: req.body.name,
        gender: req.body.gender,
        department: req.body.department,
        salary: req.body.salary,
        startDate: req.body.startDate,
        notes: req.body.notes
    });
    try {

        await newEmploye.save();
        res.redirect("/");
        // res.json({ message: "new employe save succesfuly" }, newEmploye);


    }
    catch (err) {
        res.status(400).json({ message: "error in add new employee" });

    }

});



app.get("/editEmployee/:id", async (req, res) => {
    const employee=await employees.findById(req.params.id);
    if(!employee)
    {
        res.status(404).json({message:"employe not found"});
    }
    res.render("edit",{employee});

});
app.patch("/editEmployee/:id", async (req, res) => {
    const employee = await employees.findById(req.params.id);
    // const {name,gender,department,salastartDate,notes}=req.body;

    if (!employee) {
        return res.status(404).json({ message: "error in fiing employe using id " });
    }
    if (req.body.name) {
        employee.name = req.body.name;
    }
    if (req.body.gender) {
        employee.gender = req.body.gender;
    }
    if (req.body.department) {
        employee.department = req.body.department;
    }
    if (req.body.salary) {
        employee.salary = req.body.salary;
    }
    if (req.body.startDate) {
        employee.startDate = req.body.startDate;
    }
    if (req.body.notes) {
        employee.notes = req.body.notes;
    }
    await employee.save();
    res.redirect("/");
    // res.json({ message: "employee edited successfully " });
});


app.delete("/deleteEmployee/:id", async (req, res) => {
    try {
        const deletedEmploye = await employees.findByIdAndDelete(req.params.id);
        if (!deletedEmploye) {
            return res.status(404).json({ message: "employee not found " });
        }
        res.redirect("/");
        //  res.json({ message: "employee deleted succefull", deletedEmploye });
    }
   catch{
    return res.status(400).json({ message: "failed to delete employee", error: err.message });
   }
})

app.listen(port, () => {
    console.log(`server started at ${port} `);
}) 
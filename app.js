const express = require('express');
const controller = require('./controller');
const app = express();
app.use(express.json());
let data = [];
app.post('/insert', controller.insertdata);
app.get('/getAllStudents', controller.getAllStudents);
app.get('/getbyroll', controller.getByRollNo);
app.get('/getbyname',controller.getByName);
app.get('/getbydept',controller.getByDept)
app.get('/getbyyear',controller.getByYear)
app.delete('/deletebystudent', controller.deleteStudent)
app.put('/editstudent', controller.editStudent)


app.get('/paramscheck/:id',(req,res) => {
    console.log(req.params.id);
    res.send("Params Checked");
})
app.get('/querycheck',(req,res) => {
    console.log(req.query);
    res.send("Query Params Checked");
})

app.listen(4000);
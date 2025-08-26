let data = [];
function getByRollNo(req, res) {
    console.log("[INFO] Entered into Get By Rollno");
    const rollno = req.body.rollno;
    const student = data.find(student => student.rollno === rollno);
    if (student) {
        console.log("[Success] Student Found");
        res.status(200).send(student);
    }
    else {
        console.log("[ERROR]Student Not Found");
        res.status(404).send("Student not Found");
    }

}
function getByName(req,res){
    const name = req.body.name;
    const student = data.find(s => s.name === name);
    if (student) {
        res.send(student);
    }
    else{
        res.send("Student Not Found");
    }

}
function getByDept(req,res){
    const dept = req.body.dept;
    const index = data.findIndex(s => s.dept === dept);
    if (index !== -1) {
        res.send(index,1);
    }
    else{
        res.send("Department Not Found");
    }

}
function getByYear(req,res){
    const year = req.body.year;
    const student = data.find(s => s.year === year);
    if (student) {
        res.send(student);
    }
    else{
        res.send("Year Not Found");
    }

}
function getAllStudents(req, res) {
    console.log("[INFO] Entered into Get All Students");
    res.send(data);
}

function insertdata(req, res) {
    console.log("[INFO] Entered into insert Data");
    let isDuplicate = checkifDetailsPresent(req.body.rollno);
    if (!isDuplicate) {
        console.log("[INFO] No Duplicate Found");
        data.push(req.body);
        console.log('data: ', data);
        console.log("[SUCCESS] Data Inserted Successfully");
        res.send("Data Inserted");
    }
    else {
        console.log("[INFO] Duplicate Record Found");
        res.send("Record Already Exists");
    }
}
function checkifDetailsPresent(rollno) {
    for (let i of data) {
        if (i.rollno === rollno) {
            return true;
        }
    }
    return false;
}

function deleteStudent(req, res) {
    let rollno = req.body.rollno;
    let index = data.findIndex(s => s.rollno === rollno);
    if (index !== -1) {
        data.splice(index, 1);
        console.log(data);
        res.send("Student Deleted");
    }
    else {
        res.send("Student Not Found");
    }
}
function editStudent(req, res) {
    
    let rollno = req.body.rollno;
    let index = data.findIndex(s => s.rollno === rollno)
    if (index !== -1) {
        data[index] = req.body;
        console.log(data);
        res.send("Student Updated");
    }
    else {
        res.send("Student Not Found");
    }
}

module.exports = { getByRollNo, insertdata, deleteStudent, getAllStudents,editStudent,getByName,getByDept,getByYear};
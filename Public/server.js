const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


// MYSQL CONNECTION
const db = mysql.createConnection({

    host:"localhost",
    user:"root",
    password:"2002",
    database:"hospital_management"

});

db.connect((err)=>{

    if(err){
        console.log(err);
    }else{
        console.log("MySQL Connected");
    }

});


// SERVE INDEX.HTML
app.get("/",(req,res)=>{
    res.sendFile(__dirname + "/index.html");
});

// ADD PATIENT
app.post("/addPatient",(req,res)=>{

    const {name,dob} = req.body;

    let sql = "INSERT INTO patients(name,dob) VALUES(?,?)";

    db.query(sql,[name,dob],(err,result)=>{

        if(err){
            res.json({message:"Error"});
        }else{
            res.json({message:"Patient Added Successfully"});
        }

    });

});


// GET PATIENTS
app.get("/getPatients",(req,res)=>{

    let sql = "SELECT * FROM patients";

    db.query(sql,(err,result)=>{

        if(err){
            res.json([]);
        }else{
            res.json(result);
        }

    });

});


// DELETE PATIENT
app.delete("/deletePatient/:id",(req,res)=>{

    let sql = "DELETE FROM patients WHERE id=?";

    db.query(sql,[req.params.id],(err,result)=>{

        if(err){
            res.json({message:"Error"});
        }else{
            res.json({message:"Deleted"});
        }

    });

});


app.listen(3000,()=>{

    console.log("Server running on port 3000");

});
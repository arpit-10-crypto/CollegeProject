const { faker } = require('@faker-js/faker');  // faker data to on require the fake the data
const mysql = require('mysql2'); // mysql to web server connetion 
const express = require("express");
const app = express();
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));


const connection = mysql.createConnection({
   host: "localhost",
   user: "root",
   database: "delta_app",
   password: "arpit999"
});

let getRandomeUser = () =>
{
  return [
     faker.string.uuid(),
     faker.internet.username(), // before version 9.1.0, use userName()
     faker.internet.email(),
     faker.internet.password(),
    
  ];
};


//inserting new data 
// let q = "INSERT INTO users (id, username, email,password) values ?";

// let data = [];
// for (let i=1; i<=100; i++){
//    data.push(getRandomeUser());  // 100 fake data
// }


// let user = [["123b", "123_newuserb", "abcd@gmail.comb", "abcb"],     YE simple and multipal user ko insert karne a data hai 
//             ["123c", "123_newuserc", "abcd@gmail.comc", "abcc"] 
//           ];

//home route
app.get("/", (req,res) => {
  let q= "select count (*) as total from users";   // ye ek query hai 
  //try and cathch ka use karke ham simaple querey ren karenge ge 
 try{
   connection.query(q, (err, result) => {
    if (err) throw err;
    let count = (result[0].total);
    res.render("home.ejs",{count});
  });
  } catch(err){
  console.log(err);
  res.send("some error in database")
  }
                                        // connection.end(); // agar iska use nhi karenge to ye squal querey chalta rahega 
});

//show route
app.get("/users",(req,res)=> {
  res.send("sucess");
})





app.listen("8080", () => {
  console.log("server is linsting your port")
})

//try and cathch ka use karke ham simaple querey ren karenge ge 
// try{
//   connection.query(q, [data], (err, result) => {
//     if (err) throw err;
//     console.log(result);
//   });
// } catch(err){
//   console.log(err);
// }

// connection.end(); // agar iska use nhi karenge to ye squal querey chalta rahega 


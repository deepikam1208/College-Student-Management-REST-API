const http = require('http');

let students = [];

const server = http.createServer((req, res) => {

  res.setHeader("Content-Type", "application/json");


  if (req.method === "GET" && req.url === "/students") {
    res.end(JSON.stringify(students));
  }


  else if (req.method === "GET" && req.url.startsWith("/students/")) {

    let id = req.url.split("/")[2];

    let student = students.find(s => s.id == id);

    if (!student) {
      return res.end(JSON.stringify({
        success: false,
        message: "Student not found"
      }));
    }

    res.end(JSON.stringify(student));
  }

  
  else if (req.method === "POST" && req.url === "/students") {

    let body = "";

    req.on("data", chunk => {
      body += chunk;
    });

    req.on("end", () => {

      let data = JSON.parse(body);

    
      if (!data.name || !data.email || !data.course || !data.year) {
        return res.end(JSON.stringify({
          success: false,
          message: "All fields are required"
        }));
      }

      let student = {
        id: Date.now().toString(),
        name: data.name,
        email: data.email,
        course: data.course,
        year: data.year
      };

      students.push(student);

      res.end(JSON.stringify(student));
    });
  }


  else if (req.method === "PUT" && req.url.startsWith("/students/")) {

    let id = req.url.split("/")[2];

    let body = "";

    req.on("data", chunk => {
      body += chunk;
    });

    req.on("end", () => {

      let data = JSON.parse(body);

      let student = students.find(s => s.id == id);

      if (!student) {
        return res.end(JSON.stringify({
          success: false,
          message: "Student not found"
        }));
      }

     
      if (data.name) student.name = data.name;
      if (data.email) student.email = data.email;
      if (data.course) student.course = data.course;
      if (data.year) student.year = data.year;

      res.end(JSON.stringify(student));
    });
  }

  else if (req.method === "DELETE" && req.url.startsWith("/students/")) {

    let id = req.url.split("/")[2];

    let index = students.findIndex(s => s.id == id);

    if (index === -1) {
      return res.end(JSON.stringify({
        success: false,
        message: "Student not found"
      }));
    }

    students.splice(index, 1);

    res.end(JSON.stringify({
      success: true,
      message: "Student deleted"
    }));
  }


  else {
    res.end(JSON.stringify({
      success: false,
      message: "Route not found"
    }));
  }

});

server.listen(6000, () => {
  console.log("Server running on port 6000");
});
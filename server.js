const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

const student =
 {
    name: "Jomana Salahat",
    studentID: "12429912"
};

const server = http.createServer((req, res) => {

   
    if (req.url === "/" && req.method === "GET") {

        const filePath = path.join(__dirname, "index.html");

        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "text/plain" });
                res.end("Error loading HTML file");
                return;
            }

            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        });

    }

    
    else if (req.url === "/api" && req.method === "GET") {

        try {
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(student));
        } catch (error) {
            res.writeHead(500, { "Content-Type": "text/plain" });
            res.end("Error generating JSON");
        }

    }

  
    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 Not Found");
    }

});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
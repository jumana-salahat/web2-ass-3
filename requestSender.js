const http = require("http");

const options = {
    hostname: "localhost",
    port: 3000,
    path: "/api",
    method: "GET"
};

const req = http.request(options, (res) => {

    let data = "";

    res.on("data", (chunk) => {
        data += chunk;
    });

    res.on("end", () => {
        try {
            const result = JSON.parse(data);
            console.log("Response from API:");
            console.log(result);
        } catch (error) {
            console.log("Error parsing JSON");
        }
    });

});

req.on("error", (error) => {
    console.error("Request error:", error.message);
});

req.end();
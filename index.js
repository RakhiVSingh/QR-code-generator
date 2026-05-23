let http = require("http");
let url = require("url");

let server = http.createServer((request, response) => {
    response.setHeader("Access-Control-Allow-Origin", "*"); // Fixed typo

    let dabba = url.parse(request.url, true);

    if (dabba.pathname === "/check") {
        response.end("me zinda hu");
    } else if (dabba.pathname === "/num") {
        let str = dabba.query.number;
        let n = Number(str);

        if (isNaN(n)) {
            response.end("Please enter a valid number");
        } else if (n < 0) {
            response.end("negative");
        } else if (n > 0) {
            response.end("positive");
        } else {
            response.end("zero");
        }
    } else {
        response.statusCode = 404;
        response.end("Route not found");
    }
});

server.listen(9000, () => console.log("server is ready"));
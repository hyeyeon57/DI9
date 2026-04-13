var http = require('http');
var fs = require('fs');

var app = http.createServer(function(req,res) {
  var url = req.url;
    if(req.url == '/') {
      url = '/index.html';
    }
    if(req.url == 'http://localhost:8000/favicon.ico') {
      return res.writeHead(404);
    }
    if(req.url == '/undefined') {
      return false;
    }
    res.writeHead(200);
    res.end(fs.readFileSync(__dirname + url));
});

app.listen(8000, function() {
  console.log('server is running... (http://localhost:8000/)');
});
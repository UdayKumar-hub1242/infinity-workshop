var express = require("express");
var app = express();
var port = process.env.PORT || 3000;
app.use(express.static("frontend"));
app.get("/", function(req, res){
    res.send("cannot get/!");
});
app.listen(port, function(){
    console.log("server is running at http://localhost:"+port);
});
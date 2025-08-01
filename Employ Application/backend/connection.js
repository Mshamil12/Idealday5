const mongoose = require('mongoose')

mongoose.connect("mongodb+srv://mohamedshamil:shamil@cluster0.hmoyeqc.mongodb.net/Project?retryWrites=true&w=majority&appName=Cluster0")
.then(() => console.log('Connected!'))
.catch((err)=>console.log(err))
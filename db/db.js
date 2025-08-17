import mongoose from "mongoose";
import 'dotenv/config.js'

const MongoURl='mongodb://127.0.0.1:27017/mydatabase'
// connectc to database
//console.log(process.env.MONGO_URI)
function connect(){
    mongoose.connect(process.env.MONGO_URI || MongoURl)
    .then(()=>{
        console.log("connect to the database")
    })
    .catch((err)=>{
        console.log(err)
    })

}
// Export the connect function





export default connect
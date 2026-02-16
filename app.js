const express=require('express');
const mongoose=require('mongoose');
const postRoutes = require('./routes/postRoutes');
const app=express();
const port=3000;
app.use(express.json());
main()
.then(() => console.log("Database connected"))
 .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb+srv://kvb-mol:nW547aviFmxfWVXh@cluster0.2i2gdur.mongodb.net/postsDb');
  
}
app.use("/api", postRoutes);

// const posts=[
//     {
//         id:1,
//         title:'First Post',
//         content:'This is the first post'
//     },
//     {
//         id:2,
//         title:'Second Post',
//         content:'This is the second post'
//     }
// ];


// app.get('/',(req,res)=>{
//   res.send(posts);
//  });

app.listen(port,()=>{
    console.log(`Example app listening at http://localhost:${port}`);
});
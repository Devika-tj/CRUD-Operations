const express=require('express')
const app= express()
let userRoutes=require('./routes/users')

app.use(express.json());
app.use('/users',userRoutes)

const PORT=3000;
app.listen(PORT,()=>{
    console.log(`server running on ${PORT}`)
})

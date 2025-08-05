const express=require('express')
const router=express.Router()
let users=require('../data/users')

router.get('/',(req,res)=>{
    res.json(users);
})

router.get('/:id',(req,res)=>{
    const user=users.find(u=>u.id==req.params.id)
    user? res.json(user):res.status(404).json({message:'user not found'})
})

router.post('/',(req,res)=>{
    const{name,age}=req.body
    const newUser={
        id:users.length+1,
        name,
        age:parseInt(age)
    }
    users.push(newUser);
    res.status(201).json(newUser)
})
router.put('/:id', (req, res) => {
  const { name, age } = req.body;
  const user = users.find(u => u.id == req.params.id);
  if (user) {
    user.name = name;
    user.age = parseInt(age);
    res.json(user);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});
router.delete('/:id', (req, res) => {
  const index = users.findIndex(u => u.id == req.params.id);
  if (index !== -1) {
    const removed = users.splice(index, 1);
    res.json({ message: 'User deleted', user: removed[0] });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});


module.exports = router;
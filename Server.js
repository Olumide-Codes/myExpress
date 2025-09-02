const express = require ("express");
const app = express ();
const bcrypt = require ('bcryptjs');
const { v4: uuidv4 } = require('uuid');
uuidv4();
const port  = 5000;

//database
const product = [
  {
    'id': '1',
    'name': 'rice',
    'cat': 'food',
    'cost': 'N500',
  },
  {
    'id': '2',
    'name': 'cutlass',
    'cat': 'tools',
    'cost': 'N250',
  },
];

//console.log(Math.floor(Math.random()*10**10));
//console.log(uuidv4());

app.use(express.json());

const password = 'peter123';
const numOfSalt = 10;

const hashPassword= async(password, numOfSalt)=>{
  const salt= await bcrypt.genSalt(numOfSalt);
  console.log('salt:', salt);
  const hash = await bcrypt.hash(password, salt);
  console.log('hash:', hash);
  return hash;
};


const validatePassword= async(password, hash)=>{
  const isValid = await bcrypt.compare(password, hash);
  console.log('isValid:', isValid);
  return isValid;
};

(async()=>{
  const hash = await hashPassword(password, numOfSalt);
  const validate = await validatePassword(password, hash);
})()

app.post('/login', (req, res)=>{
  const {name, password} = req.body;
  console.log(name, password);
  res.status(200).send('Login Successfully!\n');
});



app.use('/img', express.static('public'))

//params.id
app.get ('/product/:id', (req, res)=>{
  console.log("welcome...")
  const productId = req.params.id;
  const data = product.find ((val)=>(
    val.id === productId
  ));
  if (data){
    res.json(data);
  } else{
    res.send('404 error');
  }
});

//error handling middleware
app.get ('/async-error', (req, res, next)=>{
  try{
    val= myFunc();
    res.send('No Error');
  }
  catch(e){
    next(e);
  };
});
app.use ((err, req, res, next)=>{
  console.error(err);
  res.status(500).send('Something Went Wrong');
});


//app.
app.listen (port, ()=>{
  console.log(`Server running at https://localhost:${port}`);
});
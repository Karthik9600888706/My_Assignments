console.log("===========================1================================")
//Task 1: Function Declaration
function userProfile(name)
{
console.log(`Hello, ${name}!`)
}
userProfile("Karthik")

console.log("===========================2================================")
//Task 2: Arrow Function
let double=(num)=>(num*2)
{
   console.log(double(10)) 
}

console.log("===========================3 and 4================================")
//Task 3: Anonymous Function
;setTimeout(function (){
   console.log("This message is delayed by 2 seconds")
},2000)

//Task 4: Callback Function
function getUserData(callback)
{
  setTimeout(function (){
   
     callback ({name:"Karthik",age:32})
   
},3000);}

function UserDetails(user)
{
   console.log(user.name)
    console.log(user.age)

}
getUserData(UserDetails)
function isOddOrEven(number)
{
    if(number%2==0)
    {
       return "Even Number"
    }    
    else
    {   
      return "Odd Number"
    }
}
let a=11;
let result=isOddOrEven(a)
//console.log("The number " + a + " is "+isOddOrEven(a)) 
console.log("The number " + a + " is "+result)
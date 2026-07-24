function categorize_number(num)
{
if(num>0)
{
    return "Numeber is Positive Number"    
}
else if (num<0)
{
 return "Numeber is Nagative Number"     
}
else{
   return "Numeber is Zero"    
}
}
let n=-7
let result=categorize_number(n)
console.log(result)
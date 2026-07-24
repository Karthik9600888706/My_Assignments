function calculateGrade(score)
{
let grade =""

switch(true)
{
    case (score>=90 && score<=100):
         grade = "A Grade"
    break;
    case (score>=80 && score<90):
          grade = "B Grade"
    break;
       case (score>=70 && score<80):
          grade = "C Grade"
    break;
     case (score>=60 && score<70):
        grade = "D Grade"
    break;
      case (score>=50 && score<60):
         grade =  "E Grade"
    break;
    default:
           grade =  " Fail"

}
return grade
}
 
let g=89
let percentage =calculateGrade(g)
console.log("Student is : "+percentage)
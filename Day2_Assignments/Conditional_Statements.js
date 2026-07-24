function launchBrowser(browser)
{
    
    if(browser=='Chrome')
    {
        return "Browser is chrome"
    }
    else if(browser=='Firefox')
    {
         return "Browser is Firefox"
    }
    else
         {
         return "Browser is Edge"
    }
}
function runTests(test_type)
{
switch(test_type)
{
    case 'functional':
         return "Testing type is functional Testing"
    break;
    case 'sanity':
         return "Testing type is Sanity Testing"
    break;
      case 'regression':
         return "Testing type is Regression Testing"
    break;
    default:
         case 'smoke':
         return "Testing type is Smoke Testing"

}
}
let b="Firefox"
let BrowserName=launchBrowser(b)
console.log(BrowserName)

 let tt="sanity"
 let Testing_Type=runTests(tt)
 console.log(Testing_Type)
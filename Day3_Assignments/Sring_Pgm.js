console.log("===========================1================================")
let s = 'Hello World'
let words=s.split(" ")
console.log("Splitted words :",words)
let last_word=words[words.length - 1]
console.log("Last word is :" +last_word);
console.log("Lenth of the Last word is : " + last_word.length)
console.log("===========================2================================")

let s1 = " fly me to the moon "
let string_trim=s1.trim()
console.log("Trimmed String is :"+ string_trim)
let split_words=string_trim.split(" ");
console.log("splitted words :", split_words)
let last_word1=split_words[split_words.length - 1]
console.log("Last word is :" +last_word1);
let lastword_length=last_word1.length
console.log("Last word legth is :" +lastword_length);
console.log("===========================3================================")

function isAnagram(str1,str2)
{
    let s3=str1.replace(/\s/g,'').toLowerCase()
    //console.log(s3)
    let s4=str2.replace(/\s/g,'').toLowerCase()
    
    let sort_char1=s3.split('').sort().join()   
    let sort_char2=s4.split('').sort().join()     
    return sort_char1===sort_char2
}
console.log(isAnagram('listen', 'silent'))
console.log(isAnagram('hello', 'world'))
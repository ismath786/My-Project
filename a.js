//object
//var b={'title':'abc','author':'sam','price':200}
//console.log(b.title,b.author,b.price)
//console.log(b['title'],b['author'])
//console.log(typeof(b))
//console.log(Object.entries(b))
//console.log(Object.keys(b))
//console.log(Object.values(b))
//print 1-100
//for(let i=1;i<=100;i++)
//{
//console.log(i)
//}
////print the series 5,4,3,2,1
//for(let i=5;i>0;i--)
//{
//console.log(i)}
////print all 3 digit numbers that are divisible by 3 and 2
//for (let i = 100; i <= 999; i++) {
//  if (i % 3 == 0 && i % 2 == 0) {
//    console.log(i);
//  }
//}
////print all even numbers in the range(1,100)
//for (let i = 1; i <= 100; i++) {
//  if (i % 2 == 0) {
//    console.log(i);
//  }
//}
//var name="ismath";
//console.log(`Name is ${name}`)
//
//s="ismath"
//for(let i of s){
//console.log(i)}
//l=[1,2,34,45]
//for(let i of l){
//console.log(i)}
//var p={'name':'arun','age':20}
//for (let i in p){
//console.log(i,p[i])
//}
//sum elements in an array
//a=[23,67,12,90]
//sum=0
//for (let i of a){
//sum=sum+i
//console.log(sum)}
//reverse of a string
//s='hello'
//rev=''
//for (let i of s){
//rev=i+rev
//console.log(rev)}
////count of occurense of a character in a string
//s = "hello";
//ch = "e";
//let count = 0;
//
//for (let i of s) {
//  if (i === ch) {
//    count = count + 1;
//  }
//}
//{console.log(ch + " occurs " + count + " times");}
//
//
////factorial of a number
//n = 5;    // the number whose factorial you want
//let fact = 1;
//
//for (let i = 2; i <= n; i++) {
//  fact *= i;
//}
//{console.log("Factorial of", n, "is", fact);}
function Changecolor(n){
document.body.style.color=n;}
function Currentdate(){
var d=new Date();
alert(d);
}

////array function
//var z=(a,b)=>a+b
////console.log(z(76,2))
//l=[1,2,3,4]
//console.log(l.map((i)=>i**2))
////create an array which conatins the cube of each element
//console.log(l.map((i)=>i**3))
////create an array which conatins the square root of each element
//n=[81,9,16,25]
//console.log(n.map((i)=>i**0.5))

//create a array which conatins the length of each element
//colors=['red','green','blue','orange','purple']
//console.log(colors.map((i)=>i.length))
////create an arrary which conatins the title from the given sequence
//books=[{'title':'abc','author':'john','price':200},{'title':'pqr','author':'mike','price':300},{'title':'stu','author':'sam','price':350}]
//console.log(books.map((i)=>i['title']))
////add 10 to each element in the sequence
//l=[23,12,54,78,90,13]
//console.log(l.map((i)=>i+10))
////add 10 if number is greater than 50
//console.log(l.map((i)=>i>50?i+10:i))
////sub 10 if number is less than 50
//console.log(l.map((i)=>i<50?i-10:i))
//l=[23,12,54,78,90,13]
////print 'even' if number is even
//console.log(l.map((i)=>i%2==0?'even':i))
////print 'odd' if number is odd
//console.log(l.map((i)=>i%2!=0?'odd':i))
//filter
//l=[10,20,30,35,45]
////print even number usimg filter
//console.log(l.filter((i)=>i%2==0))
//c=['red','green','blue','orange']
////print colors whose length less than 5
//console.log(c.filter((i)=>i.length<5))
//l=[10,20,30,35,45]
////print those number divisible by 3 and 5
//console.log(l.filter((i)=>i%3==0 && i%5==0))
//l=[1,2,3,4]
//console.log(l.reduce((a,b)=>a+b))
//console.log(l.reduce((a,b)=>a*b))
//write a program to find the number of vowels and consonants in a string

let s = "Javascript is a scripting language";

vowels = "aeiouAEIOU";
let vowelCount = 0;
let consonantCount = 0;
consonants="bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ"
for (let i of s)
{
  if (vowels.includes(i)){
  vowelCount++;}
  else if (consonants.includes(i))
  {
  consonantCount++;}
  else{
  }
}
console.log(`vowels count,${vowelCount}`)
console.log(`consonants count,${consonantCount}`)
//array functions
//class Person()
//{
//   constructor(n,a){
//   this.name=n
//   this.age=a
//   }
//show(){
//console.log(this.name,this.age)
//}
//}
//var p1=new Person('arun',23)
//p1.show()
//class Employee extends Person
//{
//}
//var e=new Employee('amal'24)
//e.show()
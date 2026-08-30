console.log("HW6: JavaScript Fundamentals Practice");
console.log("Complete all 10 exercises. Test your code as you go.");

// ------------------------------
// Exercise 1: String variable
// TODO: Create a const called studentName and set it equal to your name.
// Then console.log studentName.
const studentName = "TJ";
console.log(studentName);

// ------------------------------
// Exercise 2: Number variable
// TODO: Create a let variable called hoursStudied.
// Set it equal to the number of hours you studied this week.
// Then console.log hoursStudied.
let hoursStudied = 10;
console.log(hoursStudied);

// ------------------------------
// Exercise 3: Boolean variable
// TODO: Create a const called isReady.
// Set it to true or false.
// Then console.log isReady.
const isReady = true;
console.log(isReady);

// ------------------------------
// Exercise 4: Array variable
// TODO: Create a const called favoriteSites.
// It should hold an array with 3 websites or apps you use.
// Then console.log favoriteSites.
const favoriteSites = ["Youtube", "Spotify","Github"];
console.log(favoriteSites);

// ------------------------------
// Exercise 5: Function with a parameter
// TODO: Write a function called makeGreeting.
// It should take one parameter: name.
// It should return a greeting like "Hello, Maya!"
// Test it with console.log(makeGreeting("Maya"));
function makeGreeting(name) {
  return "Hello, " + name + "!";
}
console.log(makeGreeting("Maya"));

// ------------------------------
// Exercise 6: Function that does math
// TODO: Write a function called calculateTotal.
// It should take two parameters: price and tax.
// It should return price + tax.
// Test it with console.log(calculateTotal(20, 2));
function calculateTotal(price, tax){
  return price + tax;
}
console.log(calculateTotal(20, 2));
// ------------------------------
// Exercise 7: Conditional
// TODO: Write a function called checkAge.
// It should take one parameter: age.
// If age is 18 or higher, return "adult".
// Otherwise, return "minor".
// Test it with console.log(checkAge(20)); and console.log(checkAge(16));
function checkAge(age){
  if (age >= 18){
    return "adult";
  }
 else{
  return "minor";
}
}
console.log(checkAge(20));
console.log(checkAge(16));
// ------------------------------
// Exercise 8: Conditional with a score
// TODO: Write a function called checkPassing.
// It should take one parameter: score.
// If score is 70 or higher, return "pass".
// Otherwise, return "try again".
// Test it with console.log(checkPassing(85)); and console.log(checkPassing(60));
function checkPassing(score){
  if (score >= 70){
    return "pass";
  } else {
    return "try again";
  }
}
console.log(checkPassing(85));
console.log(checkPassing(60));
// ------------------------------
// Exercise 9: Loop through an array
// TODO: Create a const called webSkills.
// It should hold an array with at least 3 web skills.
// Use a for loop or forEach to console.log each skill.
const webSkills = ["HTML", "CSS", "JavaScript"];
webSkills.forEach(function(skill){
  console.log(skill);
});

// ------------------------------
// Exercise 10: Loop and return a value
// TODO: Write a function called countItems.
// It should take one parameter: items.
// items will be an array.
// Use a loop to count the number of items.
// Return the count.
// Test it with console.log(countItems(["HTML", "CSS", "JS"]));
function countItems(items {
  let count = 0;
  for(let i = 0; i , items.length; i+){
    count = count + 1;
  }
  return count;
})
console.log(countItems(["HTML", "CSS", "JavaScript"]));
// ------------------------------
// Final check
// TODO: When all exercises are done, write one sentence in a comment below:
// What part of JavaScript feels clearest to you so far? 

//Functions and if/else statements so far.

//Notes: #5 threw me for a loop initially. But i figured it out.  #10 im still trying to figure out what my errors were. I feel like im overlooking something simple that im just missing.  
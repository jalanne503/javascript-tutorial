const firstName = "Abebe";
const lastName = "Bogale";

console.log(firstName + lastName);

// console.log(
//   "My" + " " + "name" + " " + "is" + " " + firstName + " " + lastName + "!",
// );

console.log(`my name is ${firstName} ${lastName}!`);


const userName=prompt(`Enter your name`).trim();
const fLetter=userName[0].toUpperCase();
const rest=userName.slice(1);
const together=fLetter+rest
console.log(`Welcome, ${together}`)



const email1='tatiana@gmail.com';
const email2='ilovecats@yahoo.com';
const email3='pirates@apple.com';

const cutpart=email1.slice(1, email1.indexOf('@')-1)
const replaced=email1.replace(cutpart,'*'.repeat(cutpart.length))
console.log(replaced)

const cutpart1=email2.slice(1, email2.indexOf('@')-1)
const replaced1=email2.replace(cutpart1,'*'.repeat(cutpart1.length))
console.log(replaced1)

const cutpart2=email3.slice(1, email3.indexOf('@')-1)
const replaced2=email3.replace(cutpart2,'*'.repeat(cutpart2.length))
console.log(replaced2)

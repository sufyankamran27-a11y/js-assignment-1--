

alert("Assalam-o-Alaikum");
alert("Welcome To Our Website \n Happy Coding");
alert("Hello... I Can Run Js Throught My Web Browser Console");




var userName;

userName = "Sufyan";

alert(` My Name Is ${userName}`)

var studentBio = "sufyanWorks097@gamil.com";

alert(studentBio);

var pizzaMessage = (`Pizza \n Pizz \n Piz \n Piza \n Pi`);

alert(pizzaMessage);


let a = 1, b = 2, c = 3;



let name, UserName, _age, $price, my_1stVariable;

//==================== RULES ========================== ?

// document.write(`( RULES OF VARIABLE CHAPTER 4 ) <br> <br>`);

// document.write("Rules For Naming JS variables <br><br>");

// document.write("Variable Names can only contain letters, numbers, $ and _. For example $my_1stVariable  <br><br>");

// document.write("Variables Must begin with a letter, $ or _. For example $name, _name or name  <br><br>");

// document.write("Variable Names Are Case Sensitive <br><br>");

// document.write("Variable Names Should Not Be JS Keywords <br><br><br><br>");


//==== MATH EXPRESSIONS=== ?

document.write(`( MATH EXPRESSIONS chapter 5 ) <br><br>`);



var Num1 = 3, Num2 = 5;

var total = Num1 + Num2;

document.write(`sum of ${Num1} and ${Num2} is ${total} <br><br>`);



var Num3 = 3, Num4 = 5;

var multiply = Num3 * Num4;



var Num5 = 3, Num6 = 5;

var minus = Num6 - Num5;

document.write(` ${Num6} minus ${Num5} is ${minus}  <br><br>`);



var Num7 = 3, Num8 = 5;
var divide = Num7 / Num8;

document.write(` ${Num7} divide  ${Num8} is ${divide}  <br><br>`);



var Num9 = 3, Num10 = 5;

var modules = Num9 % Num10;

document.write(` ${Num9} modules ${Num10} is ${modules}  <br><br>`);

var num;

document.write(`Value after variable declaration is:  ${num} <br><br>`);

num = 5;

document.write(`Initial value ${num}  <br><br>`);

num++;

document.write(`value after increment ${num} <br><br>`);

num += 7;

document.write(`value after addition 7 is ${num} <br><br>`);

--num;

document.write(`value after dcrement ${num} <br><br>`);

num %= 3;

document.write(` 3 Modulus The remainder is  ${num} <br><br>`);







var names = prompt("enter your name");

alert(`welcome to my web page ${names}`);





var enterNumber = +prompt("enter the number of tables");






var subject1 = prompt("Enter first subject name");
var subject2 = prompt("Enter second subject name");
var subject3 = prompt("Enter third subject name");



var totalMarks = 100;



var obtained1 = +prompt(`Enter Marks Of ${subject1}`);

var obtained2 = +prompt(`Enter Marks Of ${subject2}`);
var obtained3 = +prompt(`Enter Marks Of ${subject3}`);



var totalObtained = obtained1 + obtained2 + obtained3;

var grandTotal = totalMarks * 3;

var percentage = (totalObtained / grandTotal) * 100;

var subject1Percentage = ( obtained1 / totalMarks ) *100;

var subject2Percentage = ( obtained2 / totalMarks ) *100;

var subject3Percentage = ( obtained3 / totalMarks ) *100;



document.write(`
        <table border="1" cellpadding="15" style="border-collapse: collapse; text-align: center;">
            <tr>
                <th>Subject</th>
                <th>Total Marks</th>
                <th>Obtained Marks</th>
                <th>Percentage</th>
            </tr>
            <tr>
                <td>${subject1}</td>
                <td>${totalMarks}</td>
                <td>${obtained1}</td>
                <td>${subject1Percentage}%</td>
            </tr>
            <tr>
                <td>${subject2}</td>
                <td>${totalMarks}</td>
                <td>${obtained2}</td>
                <td>${subject2Percentage}%</td>
            </tr>
            <tr>
                <td>${subject3}</td>
                <td>${totalMarks}</td>
                <td>${obtained3}</td>
                <td>${subject3Percentage}%</td>
            </tr>
            <tr>
                <th>Result</th>
                <th>${grandTotal}</th>
                <th>${totalObtained}</th>
                <th>${percentage.toFixed(2)}%</th>
            </tr>
        </table>
    `);



















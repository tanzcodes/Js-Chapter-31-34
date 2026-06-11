// ==========================================
// CHAPTER 31 - 34: DATE METHODS (FIXED CODE)
// ==========================================

// --- Question 1: Current Date and Time ---
document.write("<h3>Question 1: Current Date & Time</h3>");
var currentDate = new Date();
document.write(currentDate + "<br><hr>");


// --- Question 2: Alert Current Month Name ---
document.write("<h3>Question 2: Current Month</h3>");
var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var currentMonthIndex = currentDate.getMonth();
var currentMonthName = monthNames[currentMonthIndex];
document.write("Current Month: " + currentMonthName + "<br><hr>");
alert("Current Month: " + currentMonthName);


// --- Question 3: Alert First 3 Letters of Current Day ---
document.write("<h3>Question 3: Current Day (Short)</h3>");
var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var currentDayIndex = currentDate.getDay();
var shortDayName = dayNames[currentDayIndex];
document.write("Today is: " + shortDayName + "<br><hr>");
alert("Today is: " + shortDayName);


// --- Question 4: It's Fun Day Check (Saturday/Sunday) ---
document.write("<h3>Question 4: Fun Day Check</h3>");
// 0 = Sunday, 6 = Saturday
if (currentDayIndex === 0 || currentDayIndex === 6) {
    document.write("It’s Fun day!<br><hr>");
} else {
    document.write("It's a working day.<br><hr>");
}


// --- Question 5: First fifteen days or last days ---
document.write("<h3>Question 5: Month Part Check</h3>");
var dateOfMonth = currentDate.getDate();
if (dateOfMonth < 16) {
    document.write("First fifteen days of the month<br><hr>");
} else {
    document.write("Last days of the month<br><hr>");
}


// --- Question 6: Minutes since Jan 1, 1970 ---
document.write("<h3>Question 6: Epoch Time Tracker</h3>");
var totalMilliseconds = currentDate.getTime();
var totalMinutes = totalMilliseconds / (1000 * 60);

document.write("Current Date: " + currentDate + "<br>");
document.write("Elapsed milliseconds since January 1, 1970: " + totalMilliseconds + "<br>");
document.write("Elapsed minutes since January 1, 1970: " + totalMinutes + "<br><hr>");


// --- Question 7: Check if it's AM or PM ---
document.write("<h3>Question 7: AM / PM Operational State</h3>");
var hours = currentDate.getHours();
if (hours < 12) {
    alert("It's AM");
    document.write("Time state: It's AM<br><hr>");
} else {
    alert("It's PM");
    document.write("Time state: It's PM<br><hr>");
}


// --- Question 8: Create a date object for last day of last month of 2020 ---
document.write("<h3>Question 8: Later Date Configuration</h3>");
// Month index 11 is December. Day 31 sets it to Dec 31, 2020.
var laterDate = new Date(2020, 11, 31);
document.write("Later date: " + laterDate + "<br><hr>");


// --- Question 9: Days passed since 1st Ramadan (Assuming June 18, 2015 as per standard curriculum reference) ---
document.write("<h3>Question 9: Days Since Ramadan 2015</h3>");
var ramadanStartDate = new Date(2015, 5, 18); // June is index 5
var differenceInTime = currentDate.getTime() - ramadanStartDate.getTime();
var daysPassed = Math.floor(differenceInTime / (1000 * 60 * 60 * 24));
document.write(daysPassed + " days have passed since 1st Ramadan, 2015<br><hr>");


// --- Question 10: Seconds elapsed between start of 2015 and target date ---
document.write("<h3>Question 10: Seconds Elapsed in 2015</h3>");
var referenceDate = new Date("December 5, 2015 22:16:16");
var startOf2015 = new Date(2015, 0, 1); // Jan 1, 2015
var diffInSeconds = Math.floor((referenceDate.getTime() - startOf2015.getTime()) / 1000);
document.write("On reference date " + referenceDate + ", " + diffInSeconds + " seconds had passed since beginning of 2015<br><hr>");


// --- Question 11: Reset hours extract one hour ahead ---
document.write("<h3>Question 11: Time Displacement (1 Hour Ago)</h3>");
var dateInstance = new Date();
document.write("Current date: " + dateInstance + "<br>");
// Extracting current hour and subtracting 1
var exactHour = dateInstance.getHours();
dateInstance.setHours(exactHour - 1);
document.write("1 hour ago, it was: " + dateInstance + "<br><hr>");


// --- Question 12: Reset year 100 years back ---
document.write("<h3>Question 12: Century Retroversion (100 Years Back)</h3>");
var ageDate = new Date();
document.write("Current date: " + ageDate + "<br>");
var exactYear = ageDate.getFullYear();
ageDate.setFullYear(exactYear - 100);
alert("100 years back, it was: " + ageDate);
document.write("100 years back, it was: " + ageDate + "<br><hr>");


// --- Question 13: Calculate age based on user birthday input ---
document.write("<h3>Question 13: Age Calculator Registry</h3>");
var userAgeInput = prompt("Enter your age or your birth year (e.g. 1995):");
if (userAgeInput) {
    var calculatedBirthYear;
    var currentActiveYear = currentDate.getFullYear();

    if (userAgeInput.length === 4) {
        // User entered a birth year
        calculatedBirthYear = parseInt(userAgeInput);
        var calculatedAge = currentActiveYear - calculatedBirthYear;
        document.write("Your age is: " + calculatedAge + "<br>");
        document.write("Your birth year is: " + calculatedBirthYear + "<br><hr>");
    } else {
        // User entered their numerical age
        var numericAge = parseInt(userAgeInput);
        calculatedBirthYear = currentActiveYear - numericAge;
        document.write("Your age is: " + numericAge + "<br>");
        document.write("Your birth year is: " + calculatedBirthYear + "<br><hr>");
    }
}


// --- Question 14: K-Electric Bill Generator Module ---
document.write("<h3>Question 14: K-Electric Bill Statement</h3>");
var customerName = "Tanzila"; // Custom customer identifier registry
var monthBillingList = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var currentBillMonth = monthBillingList[currentDate.getMonth()];
var numberOfUnits = 410;
var chargesPerUnit = 16;
var latePaymentSurcharge = 350;

var netAmountPayable = numberOfUnits * chargesPerUnit;
var grossAmountPayable = netAmountPayable + latePaymentSurcharge;

document.write("<h2>K-Electric Bill</h2>");
document.write("Customer Name: <b>" + customerName + "</b><br>");
document.write("Current Month: <b>" + currentBillMonth + "</b><br>");
document.write("Number of units: <b>" + numberOfUnits + "</b><br>");
document.write("Charges per unit: <b>" + chargesPerUnit + "</b><br><br>");

document.write("Net Amount Payable (Within Due Date): <b>" + netAmountPayable.toFixed(2) + "</b><br>");
document.write("Late Payment Surcharge: <b>" + latePaymentSurcharge.toFixed(2) + "</b><br>");
document.write("Gross Amount Payable (After Due Date): <b>" + grossAmountPayable.toFixed(2) + "</b><br>");
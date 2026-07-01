// ADD A FUNCTION CALLED CALCULATE
function calculate(x, y, operation) {
    var result;

    switch (operation) {
        case "add":
            result = x + y;
            break;
        case "subtract":
            result = x - y;
            break;
        case "multiply":
            result = x * y;
            break;
        case "divide":
            result = x / y;
            break;
        default:
            result = "invalid";
    }

    return result;
}

var output; // moved outside loop

do {
    // COLLECT FIRST NUMBER FROM USER
    var num1 = Number(prompt("Enter the first number:"));

    // COLLECT SECOND NUMBER FROM USER
    var num2 = Number(prompt("Enter the second number:"));

    // COLLECT OPERATION TO PERFORM (+,-,*,/) FROM USER
    var operation = prompt("Enter operation (add, subtract, multiply, divide):");

    // CALL THE FUNCTION AND RETURN THE RESULT WITHIN AN ALERT
    output = calculate(num1, num2, operation);

    if (output === "invalid") {
        alert("Invalid operation. Please try again.");
    } else {
        alert("The result is " + output);
    }

} while (output === "invalid");
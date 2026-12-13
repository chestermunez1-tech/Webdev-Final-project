


function register() {

    let fullname = document.getElementById("rname").value;
    let school = document.getElementById("school").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("rpass").value;
    let confirmPassword = document.getElementById("rcpass").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (fullname == "" || school == "" || username == "" ||
        password == "" || confirmPassword == "") {

        alert("Please complete all fields.");

    }
    else if (password != confirmPassword) {

        alert("Passwords do not match!");

    }
    else {

        let flag = false;

        for (let i = 0; i < users.length; i++) {

            if (users[i].username == username) {
                flag = true;
            }
        }

        if (flag == true) {

            alert("Username already exists.");

        }
        else {

            let newUser = {
                fullname: fullname,
                school: school,
                username: username,
                password: password
            };

            users.push(newUser);

            localStorage.setItem("users", JSON.stringify(users));

            alert("Registration successful!");

            window.location.href = "login.html";

        }
    }
}


function login() {

    let username = document.getElementById("lname").value;
    let password = document.getElementById("lpass").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let flag = false;

    for (let i = 0; i < users.length; i++) {

        if (users[i].username == username &&
            users[i].password == password) {

            flag = true;
        }
    }

    if (flag == true) {

        localStorage.setItem("currentUser", username);

        alert("Login successful!");

        window.location.href = "index.html";

    }
    else {

        alert("Incorrect username or password.");

    }
}



function showPassword(inputID, buttonID) {

    let passwordBox = document.getElementById(inputID);
    let passwordButton = document.getElementById(buttonID);

    if (passwordBox.type == "password") {

        passwordBox.type = "text";
        passwordButton.innerHTML = "Hide Password";

    }
    else {

        passwordBox.type = "password";
        passwordButton.innerHTML = "Show Password";

    }
}


let currentUser = localStorage.getItem("currentUser");
let classes = [];

if (document.getElementById("weeklySchedule")) {

    if (currentUser == null) {

        window.location.href = "login.html";

    }
    else {

        classes = JSON.parse(
            localStorage.getItem("classes_" + currentUser)
        ) || [];

        let users = JSON.parse(localStorage.getItem("users")) || [];

        for (let i = 0; i < users.length; i++) {

            if (users[i].username == currentUser) {

                document.getElementById("welcome").innerHTML =
                    "Welcome, " + users[i].fullname + "!";

                document.getElementById("schoolName").innerHTML =
                    users[i].school;

            }
        }

        showToday();
        showWeekly();

    }
}




function addClass() {

    let subject = document.getElementById("subject").value;
    let day = document.getElementById("day").value;
    let start = document.getElementById("startTime").value;
    let end = document.getElementById("endTime").value;
    let room = document.getElementById("room").value;

    if (subject == "" || day == "" || start == "" ||
        end == "" || room == "") {

        alert("Please complete all class information.");

    }
    else if (start >= end) {

        alert("Please enter a valid class time.");

    }
    else {

        let flag = false;

        for (let i = 0; i < classes.length; i++) {

            if (classes[i].day == day &&
                start < classes[i].end &&
                end > classes[i].start) {

                flag = true;

            }
        }

        if (flag == true) {

            alert("Schedule conflict!");

        }
        else {

            let newClass = {
                subject: subject,
                day: day,
                start: start,
                end: end,
                room: room
            };

            classes.push(newClass);

            localStorage.setItem(
                "classes_" + currentUser,
                JSON.stringify(classes)
            );

            alert("Class successfully added!");

            document.getElementById("subject").value = "";
            document.getElementById("day").value = "";
            document.getElementById("startTime").value = "";
            document.getElementById("endTime").value = "";
            document.getElementById("room").value = "";

            showToday();
            showWeekly();

        }
    }
}



function showToday() {

    let days = [
        "Sunday", "Monday", "Tuesday",
        "Wednesday", "Thursday", "Friday", "Saturday"
    ];

    let today = days[new Date().getDay()];

    document.getElementById("todayDate").innerHTML =
        "Today is " + today;

    let output = "";
    let found = false;

    for (let i = 0; i < classes.length; i++) {

        if (classes[i].day == today) {

            found = true;

            output += "<p><b>" + classes[i].subject + "</b></p>";
            output += "<p>Time: " + classes[i].start + " - " + classes[i].end + "</p>";
            output += "<p>Room: " + classes[i].room + "</p>";
            output += "<hr>";

        }
    }

    if (found == false) {
        output = "<p>No classes scheduled for today.</p>";
    }

    document.getElementById("todayClasses").innerHTML = output;
}


function showWeekly() {

    let days = [
        "Monday", "Tuesday", "Wednesday",
        "Thursday", "Friday", "Saturday", "Sunday"
    ];

    let output = "";

    for (let i = 0; i < days.length; i++) {

        let found = false;

        for (let j = 0; j < classes.length; j++) {

            if (classes[j].day == days[i]) {

                found = true;

                output += "<tr>";
                output += "<td>" + days[i] + "</td>";
                output += "<td>" + classes[j].subject + "</td>";
                output += "<td>" + classes[j].start + " - " + classes[j].end + "</td>";
                output += "<td>" + classes[j].room + "</td>";
                output += "</tr>";

            }
        }

        if (found == false) {

            output += "<tr>";
            output += "<td>" + days[i] + "</td>";
            output += "<td colspan='3'>No classes</td>";
            output += "</tr>";

        }
    }

    document.getElementById("weeklySchedule").innerHTML = output;
}



function logout() {

    localStorage.removeItem("currentUser");

    window.location.href = "login.html";

}

function validateForm() {
    let fname = document.getElementById("fname").value.trim();
    let mname = document.getElementById("mname").value.trim();
    let lname = document.getElementById("lname").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let cpassword = document.getElementById("cpassword").value;
    let fileInput = document.getElementById("profilePic");
    let file = fileInput.files[0];

    let namePattern = /^[A-Za-z]+$/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let allowedExtensions = /(\.jpg|\.jpeg|\.png)$/i;

    // Mandatory Fields
    if (fname === "" || lname === "" || email === "" || password === "" || cpassword === "" || !file) {
        alert("Please fill all mandatory fields!");
        return false;
    }

    // Name Validation
    if (!namePattern.test(fname)) {
        alert("First name must contain only letters (no spaces or special characters).");
        return false;
    }

    if (mname !== "" && !namePattern.test(mname)) {
        alert("Middle name must contain only letters (no spaces or special characters).");
        return false;
    }

    if (!namePattern.test(lname)) {
        alert("Last name must contain only letters (no spaces or special characters).");
        return false;
    }

    // Email Validation
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address!");
        return false;
    }

    // Password Validation
    if (password.length < 8) {
        alert("Password must be at least 8 characters long!");
        return false;
    }

    if (password !== cpassword) {
        alert("Password and Confirm Password must match!");
        return false;
    }

    // File Extension Validation
    if (!allowedExtensions.exec(file.name)) {
        alert("Only JPG, JPEG, and PNG files are allowed!");
        return false;
    }

    // File Size Validation (1MB = 1048576 bytes)
    if (file.size > 1048576) {
        alert("Profile picture size must be less than 1MB!");
        return false;
    }

    // Success
    alert("Form submitted successfully!");
    return true;
}

function changeDepartmentTheme(){
    let dept=document.getElementById("department").value;

    let labels=document.querySelectorAll(".form-label");
    let inputs=document.querySelectorAll(".form-input");

    if(dept===""){
        inputs.forEach(input => input.disabled=true);
        alert("please select a department first");
        return;
    }

    inputs.forEach(input => input.disabled=false);
    
    labels.forEach(label => {
        label.classList.remove("it-label","hr-label","intern-label");
    })

    inputs.forEach(input => {
        input.classList.remove("it-input","hr-input","intern-input");
    })

    if(dept=== "it"){
        labels.forEach(label => label.classList.add("it-label"));
        inputs.forEach(input => input.classList.add("it-input"));
    }

    else if(dept==="hr"){
        labels.forEach(label => label.classList.add("hr-label"));
        inputs.forEach(input => input.classList.add("hr-input"));
    }
    else if(dept==="intern"){
        labels.forEach(label => label.classList.add("intern-label"));
        inputs.forEach(input => input.classList.add("intern-input"));
    }
}
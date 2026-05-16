const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

// Array to store students
let students = [];

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document
    .getElementById("confirmPassword")
    .value.trim();
  const phone = document.getElementById("phone").value.trim();
  const course = document.getElementById("course").value;
  const message = document.getElementById("message").value.trim();

  const gender = document.querySelector('input[name="gender"]:checked');

  const hobbyCheckboxes = document.querySelectorAll(
    '.hobbies input[type="checkbox"]:checked',
  );

  let hobbies = [];

  hobbyCheckboxes.forEach((checkbox) => {
    hobbies.push(checkbox.value);
  });

  clearErrors();

  let isValid = true;

  // Name Validation
  if (name === "") {
    showError("nameError", "Full name is required");
    isValid = false;
  }

  // Email Validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (email === "") {
    showError("emailError", "Email is required");
    isValid = false;
  } else if (!email.match(emailPattern)) {
    showError("emailError", "Enter valid email address");
    isValid = false;
  }

  // Password Validation
  if (password.length < 6) {
    showError("passwordError", "Password must be at least 6 characters");
    isValid = false;
  }

  // Confirm Password
  if (confirmPassword !== password) {
    showError("confirmPasswordError", "Passwords do not match");
    isValid = false;
  }

  // Phone Validation
  const phonePattern = /^[0-9]{11}$/;

  if (!phone.match(phonePattern)) {
    showError("phoneError", "Enter valid 11-digit phone number");
    isValid = false;
  }

  // Gender Validation
  if (!gender) {
    showError("genderError", "Select gender");
    isValid = false;
  }

  // Course Validation
  if (course === "") {
    showError("courseError", "Select course");
    isValid = false;
  }

  // Hobby Validation
  if (hobbies.length === 0) {
    showError("hobbyError", "Select at least one hobby");
    isValid = false;
  }

  // Message Validation
  if (message.length < 10) {
    showError("messageError", "Message should be at least 10 characters");
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  const student = {
    name,
    email,
    phone,
    gender: gender.value,
    course,
    hobbies,
    message,
  };

  students.push(student);

  displayStudents();

  form.reset();

  alert("Student Registered Successfully!");
});

function showError(id, message) {
  document.getElementById(id).innerText = message;
}

function clearErrors() {
  const errors = document.querySelectorAll(".error");

  errors.forEach((error) => {
    error.innerText = "";
  });
}

function displayStudents() {
  studentList.innerHTML = "";

  students.forEach((student, index) => {
    studentList.innerHTML += `
      <div class="student-card">
        <p><span>ID:</span> ${index + 1}</p>
        <p><span>Name:</span> ${student.name}</p>
        <p><span>Email:</span> ${student.email}</p>
        <p><span>Phone:</span> ${student.phone}</p>
        <p><span>Gender:</span> ${student.gender}</p>
        <p><span>Course:</span> ${student.course}</p>
        <p><span>Hobbies:</span> ${student.hobbies.join(", ")}</p>
        <p><span>About:</span> ${student.message}</p>
      </div>
    `;
  });
}

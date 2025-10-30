// =======================
// VibeCoding Mini E-Learning Platform
// =======================

// Course data stored in a JS array (can later be replaced with API or JSON)
const courses = [
  {
    id: 1,
    title: "Introduction to HTML",
    description: "Learn the basics of HTML to structure your web pages.",
    lessons: ["What is HTML?", "Common Tags", "Building Your First Page"],
  },
  {
    id: 2,
    title: "CSS Fundamentals",
    description: "Understand how to style your website with CSS.",
    lessons: ["Selectors & Properties", "Layouts", "Responsive Design"],
  },
  {
    id: 3,
    title: "JavaScript Basics",
    description: "Start coding with JavaScript and make your pages interactive.",
    lessons: ["Variables & Functions", "DOM Manipulation", "Events"],
  },
];

const coursesContainer = document.getElementById("coursesContainer");
const courseDetails = document.getElementById("courseDetails");
const courseList = document.getElementById("courseList");

const courseTitle = document.getElementById("courseTitle");
const courseDescription = document.getElementById("courseDescription");
const lessonList = document.getElementById("lessonList");
const completionMessage = document.getElementById("completionMessage");

const backBtn = document.getElementById("backBtn");
const completeBtn = document.getElementById("completeBtn");

let selectedCourse = null;

// =======================
// Load Courses
// =======================
function loadCourses() {
  coursesContainer.innerHTML = "";
  courses.forEach((course) => {
    const card = document.createElement("div");
    card.classList.add("course-card");
    card.innerHTML = `
      <h3>${course.title}</h3>
      <p>${course.description}</p>
    `;
    card.addEventListener("click", () => showCourseDetails(course.id));
    coursesContainer.appendChild(card);
  });
}

// =======================
// Show Course Details
// =======================
function showCourseDetails(courseId) {
  selectedCourse = courses.find((c) => c.id === courseId);

  courseList.classList.add("hidden");
  courseDetails.classList.remove("hidden");

  courseTitle.textContent = selectedCourse.title;
  courseDescription.textContent = selectedCourse.description;

  lessonList.innerHTML = "";
  selectedCourse.lessons.forEach((lesson) => {
    const li = document.createElement("li");
    li.textContent = lesson;
    lessonList.appendChild(li);
  });

  completionMessage.classList.add("hidden");
}

// =======================
// Mark Course as Completed
// =======================
completeBtn.addEventListener("click", () => {
  if (selectedCourse) {
    completionMessage.classList.remove("hidden");
  }
});

// =======================
// Go Back to Course List
// =======================
backBtn.addEventListener("click", () => {
  courseDetails.classList.add("hidden");
  courseList.classList.remove("hidden");
});

// Load courses on page load
loadCourses();

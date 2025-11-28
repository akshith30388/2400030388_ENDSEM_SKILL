const searchInput = document.getElementById("searchInput");
const students = document.querySelectorAll("#studentList li");

searchInput.addEventListener("keyup", function () {
    const value = searchInput.value.toLowerCase();

    students.forEach(function (student) {
        const name = student.dataset.name.toLowerCase();
        const roll = student.dataset.roll;

        if (name.includes(value) || roll.includes(value)) {
            student.style.display = "block";
        } else {
            student.style.display = "none";
        }
    });
});

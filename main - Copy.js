
    // Student Class
    class Student {

        // Private Fields
        #name;
        #grade1;
        #grade2;
        #grade3;
        #attendance;

        // Constructor
        constructor(name, grade1, grade2, grade3, attendance) {

            this.#name = name;

            this.grade1 = grade1;
            this.grade2 = grade2;
            this.grade3 = grade3;
            this.attendance = attendance;
        }

        // Setters

        set grade1(value) {

            if (value === "" || !Number.isFinite(Number(value)) ||
                Number(value) < 0 || Number(value) > 100) {

                throw new Error("الدرجة الأولى يجب أن تكون بين 0 و100");
            }

            this.#grade1 = Number(value);
        }

        set grade2(value) {

            if (value === "" || !Number.isFinite(Number(value)) ||
                Number(value) < 0 || Number(value) > 100) {

                throw new Error("الدرجة الثانية يجب أن تكون بين 0 و100");
            }

            this.#grade2 = Number(value);
        }

        set grade3(value) {

            if (value === "" || !Number.isFinite(Number(value)) ||
                Number(value) < 0 || Number(value) > 100) {

                throw new Error("الدرجة الثالثة يجب أن تكون بين 0 و100");
            }

            this.#grade3 = Number(value);
        }

        set attendance(value) {

            if (value === "" || !Number.isFinite(Number(value)) ||
                Number(value) < 0 || Number(value) > 100) {

                throw new Error("نسبة الحضور يجب أن تكون بين 0 و100");
            }

            this.#attendance = Number(value);
        }

        // Getters

        get name() {
            return this.#name;
        }

        get grade1() {
            return this.#grade1;
        }

        get grade2() {
            return this.#grade2;
        }

        get grade3() {
            return this.#grade3;
        }

        get attendance() {
            return this.#attendance;
        }

        // Calculate Average

        getAverage() {

            return (
                this.#grade1 +
                this.#grade2 +
                this.#grade3
            ) / 3;
        }
    }
    // Step 2: Students Array

    let studentsList = [];

    // Step 3: Get HTML Elements

    const nameInput = document.getElementById("studentName");

    const grade1Input = document.getElementById("grade1");

    const grade2Input = document.getElementById("grade2");

    const grade3Input = document.getElementById("grade3");

    const attendanceInput = document.getElementById("attendance");

    const addStudentBtn = document.getElementById("addStudent");

    const mercyBtn = document.getElementById("mercyCommittee");

    const errorBox = document.getElementById("errorMessage");

    const studentsBox = document.getElementById("studentsDisplay");

    const reportBox = document.getElementById("finalReport");
    // Step 4: Add Student

    addStudentBtn.onclick = function () {

        try {

            errorBox.style.display = "none";

            const name = nameInput.value.trim();

            if (name === "") {

                throw new Error("من فضلك أدخل اسم الطالب");

            }
            // Create Student Object

            const student = new Student(
                name,
                grade1Input.value,
                grade2Input.value,
                grade3Input.value,
                attendanceInput.value
            );
            // Add Student to Array

            studentsList.push(student);
            // Remove Initial Message
            if (studentsList.length === 1) {
                studentsBox.innerHTML = "";
            }
            // Display Student
    console.log("JavaScript is working!");

    console.log("Students List:", studentsList);

    console.log("Final Report Element:", reportBox);
            studentsBox.innerHTML += `

                <div class="alert alert-success mt-2">

                    <strong>اسم الطالب:</strong>
                    ${student.name}

                    <br>

                    <strong>المتوسط:</strong>
                    ${student.getAverage().toFixed(2)}

                    <br>

                    <strong>الحضور:</strong>
                    ${student.attendance}%

                </div>

            `;
            // Clear Inputs

            nameInput.value = "";
            grade1Input.value = "";
            grade2Input.value = "";
            grade3Input.value = "";
            attendanceInput.value = "";

            // Clear Old Report

            reportBox.innerHTML = "No report available.";

        }

        catch (error) {

            errorBox.style.display = "block";

            errorBox.innerHTML = `
                <div class="alert alert-danger">
                    ${error.message}
                </div>
            `;

        }

    };


    // Step 5: Mercy Committee
    mercyBtn.onclick = function () {

        errorBox.style.display = "none";

        // Filter

        const strugglingStudents = studentsList.filter(student => {

            const average = student.getAverage();

            return average >= 40 && average <= 49;

        });


        // Check Empty Array

        if (strugglingStudents.length === 0) {

            reportBox.innerHTML = `
                <div class="alert alert-info">
                    لا يوجد طلاب متعثرون يحتاجون إلى لجنة الرأفة.
                </div>
            `;

            return;
        }


        // Map

        const updatedStudents = strugglingStudents.map(student => {

            return {

                name: student.name,

                oldAverage: student.getAverage(),

                newAverage: student.getAverage() + 5

            };

        });


        // Reduce

        const totalAverage = updatedStudents.reduce((total, student) => {

            return total + student.newAverage;

        }, 0);


        // Calculate General Average

        const generalAverage = totalAverage / updatedStudents.length;


        // Display Final Report

        reportBox.innerHTML = `

            <div class="card p-3 mt-3">

                <h3>التقرير النهائي للجنة الرأفة</h3>

                <hr>

                <p>
                    عدد الطلاب المتعثرين:
                    <strong>${updatedStudents.length}</strong>
                </p>

                <h5>أسماء الطلاب بعد الرأفة:</h5>

                ${updatedStudents.map(student => `

                    <div class="alert alert-success">

                        اسم الطالب: ${student.name}

                        <br>

                        المتوسط قبل الرأفة:
                        ${student.oldAverage.toFixed(2)}

                        <br>

                        المتوسط بعد الرأفة:
                        ${student.newAverage.toFixed(2)}

                    </div>

                `).join("")}

                <h4>
                    المتوسط العام بعد الرأفة:
                    ${generalAverage.toFixed(2)}
                </h4>

            </div>

        `;
    // Step 8: Initial Display


    displayStudents();
    displayReport();

    };
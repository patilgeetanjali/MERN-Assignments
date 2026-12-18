const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,
    }
]

// Q1 Display all student records.
for (i=0;i<students.length;i++){
    console.log(`Id: ${students[i].id}`)
    console.log(`Name: ${students[i].name}`)
    console.log(`Email: ${students[i].email}`)
    console.log(`Course: ${students[i].course}`)
    console.log(`Marks: ${students[i].marks}`)
    console.log(`City: ${students[i].city}`)
    console.log(`Is Active: ${students[i].isActive}`)
    console.log(`----------------------------`)
}

// Q2. Display only the name, email and course of each student using the map() method.
const studentDetails=students.map(students=>({
    name:students.name,
    email:students.email,
    course:students.course,
}))
console.log(studentDetails)

// Q3. Display all students enrolled in the MERN Stack course using the filter() method.
students.filter((e)=>e.course=="MERN Stack").forEach((e)=>console.log(e))

// Q4. Display all students who have scored more than 75 marks using the filter() method.
students.filter((e)=>e.marks>75).forEach((e)=>console.log(e))

// Q5. Find the student whose ID is 3 using the find() method.
const s=students.find((e)=>e.id==3)
console.log(s)

// Q6. Sort students by their marks in descending order using the sort() method.
students.sort((x,y)=>y.marks-x.marks).forEach((e)=>console.log(e))

// Q7. Display the names of all students in uppercase using the map() method.
students.map((e)=>e.name.toUpperCase()).forEach((e)=>console.log(e))
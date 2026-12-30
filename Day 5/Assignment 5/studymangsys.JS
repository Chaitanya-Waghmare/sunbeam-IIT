let arr1 = [
    {
        "id": "",
        "name": "",
        "email": "",
        "cource": "",
        "marks": "0",
        "city": "",
        "isActive": ""
    }]

console.log(arr1)

 arr1 = [{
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
}, {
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
},
];
// arr1[0].id = 12
// arr1[0].name = "chaitanya"
// arr1[0].id = "chaitanya@gmail.com"
// arr1[0].cource = "CSE"
// arr1[0].marks = 90
// arr1[0].city = "Nanded"
// arr1[0].isActive = "yes"

// Q1. . Display all student records.
console.log("Show a all student records :")
for (let e of arr1) {
    console.log(e)
}

// for (let i = 0; i < arr1.length; i++) {
//     console.log(arr1[i])
// }

// arr1.forEach((s) => {
//     console.log(s);
// });


// 2. Display only the name, email and course of each student using the map() method
console.log("Show a name,email and course :")
console.log(
  arr1.map((e) => `${e.name}, ${e.email}, ${e.course}`).join("\n")
);

// 3. Display all students enrolled in the MERN Stack course using the filter() method.
console.log("Show a course is MERN Stack :")
arr1
.filter((e)=>e.course==="MERN Stack")
 .forEach((e)=>console.log(e.name))

// 4. Display all students who have scored more than 75 marks using the filter() method.
console.log("whow a marks is >75 :")
arr1.
filter((e)=>e.marks>75).forEach((e)=>console.log(e))

// 5. Find the student whose ID is 3 using the find() method.
// arr1.
// filter((e)=>e.id==3).forEach((e)=>console.log(e))
console.log("Find a id is 3 :")
const findbyid= arr1.find((e)=>e.id===3);
console.log(findbyid);


// 6. Sort students by their marks in descending order using the sort() method.
console.log("Sort by DESC order :")
const sortbydesc=arr1.sort((a,b)=>b.marks-a.marks);
console.log(sortbydesc);

// 7. Display the names of all students in uppercase using the map() method.
console.log("Display a name is uppercase :")
const uppercase=arr1.map((e)=>e.name.toUpperCase());
console.log(uppercase)



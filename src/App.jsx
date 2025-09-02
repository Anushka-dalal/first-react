// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

function App() {
  let student = {
    "name": "anushka",
    "age" : 21,
  };
  let product = {
    "productName":"Wireless Mouse",
    "quantity": 3,
    "price":499,
  };
  let Attendence = {
    "name" : "Anjali",
    "isPresent" : true,
  };
  let stud = {
    "firstName":"Amit",
    "lastName" : "Sharma",
  };
  let Loan = {
    "loanAmount" : 500000,
    "interestRate" : 8,
    "tenureYears" : 5,
  };
  let P = Loan.loanAmount;
  let R = Loan.interestRate / (12 * 100)
  let N = Loan.tenureYears * 12
  let EMI =( P * R * (1 + R)**N) / ((1 + R)**N - 1)

  let person = {
    "name" : "priya",
    "subjects" : ["Math","Science","English"]
  }
  let employee = {
    "employeeName" : "Suresh",
    "basic" : 25000,
    "hra" : 10000,
  };
  let Product = {
    "item" : "Smartphone",
    "price" : 20000,
    "discount" : 10,
  };
  let order = {
    "orderId": "ORD1234",
    "customer": "Meena",
    "items": 4,
    "itemPrice": 3200,
  };
  let weatherReport = {
    "city" : "Mumbai",
    "temperature" : 30,
  };
  return (
    <>
    <h2>Student Greeting</h2>
    <p>Hello {student.name}! your age is {student.age}</p>
    <hr />

    <h2>Product Price Calculation</h2>
    <p>Total cost of {product.productName} Product = Rs. {product.quantity * product.price} </p>
    <hr />

    <h2>Conditional Attendence Status</h2>
    <p>{Attendence.name} is {Attendence.isPresent ? "Present" : "Absent"}</p>
    <hr />

    <h2>Full Name Formatting</h2>
    <p>Full Name of {stud.firstName} is "{stud.firstName + " " + stud.lastName}"</p>
    <hr />

    <h2>Loan EMI Display</h2>
    <p>Loan Amount = {Loan.loanAmount}</p>
    <p>Interest Rate = {Loan.interestRate}</p>
    <p>Tenure = {Loan.tenureYears}</p>
    <p>EMI = Rs. {EMI}</p>
    <hr />

    <h2>Favorite Subjects List</h2>
    {/* <p>{person.name}'s favorite subjects are {person.subjects.map((sub) => sub + ", " )}</p> */}
    <p>{person.name}'s favorite subjects are {person.subjects.map((sub) => sub != person.subjects[person.subjects.length - 1] ? sub + ", " : sub + "." )}</p>
    <hr />

    <h2>Employee Salary Breakdown</h2>
    <p>Employee {employee.employeeName} salary details : </p>  
    <p>basic salary = {employee.basic} </p>
    <p>HRA = {employee.hra}</p>
    <p>Total Salary = Rs. {employee.basic + employee.hra}</p>
    <hr />

    <h2>Product Discount Price</h2>
    <p>Product details : </p>
    <p>Product = {Product.item}</p>
    <p>Original Price = {Product.price}</p>
    <p>Discount = {Product.discount} %</p>
    <p>Final Price = Rs. {Product.price - (Product.price * Product.discount) / 100}</p>
    <hr />

    <h2>Online Order Summary</h2>
    <p>Order details : </p>
    <p>Order id = {order.orderId}</p>
    <p>Customer Name = {order.customer}</p>
    <p>Number of Items  = {order.items}</p>
    <p>Total Price = {order.itemPrice * order.items}</p>
    <hr />

    <h2>Weather Report</h2>
    <p>City = {weatherReport.city}</p>
    <p>Temperature = {weatherReport.temperature} degree Celsius</p>
    <p>In Fahrenheit = {(weatherReport.temperature * 9/5) + 32} Fahrenheit</p>
    <hr />
    </>

  )
}

export default App

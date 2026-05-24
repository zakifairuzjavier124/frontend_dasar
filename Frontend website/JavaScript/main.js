// console.log("Hello World External")

// Variable

// var varVariable = "Hello from Var"
// console.log(varVariable)
// var varVariable = "Hello from Var below"
// console.log(varVariable)
// var varVariable = "Hello from Var again"
// console.log(varVariable)

// let letVariable = "Hello from List"
// let letVariable
// console.log(letVariable)
// letVariable = "Hello from Let again"
// console.log(letVariable)

// const constVariable
// console.log(constVariable)
// const constVariable = "Hello from const below"
// constVariable = "Hello from const again"

// Data Type

// let undefinedValue
// console.log(undefinedValue)

// let nullValue = null
// console.log(null)

// let numberValue = "10"
// console.log(typeof numberValue)

// let stringValue = "Hello"
// console.log(typeof StringValue)

// let booleanValue = false
// console.log(booleanValue)
// booleanValue = false
// console.log(typeof booleanValue)

// let objectValue = {
//     key: "value",
//     a: 1
// }
// console.log(typeof objectValue.key)
// console.log(typeof objectValue.a)

// Arithmetic Operator
// let num1 = 2, num2 = 3, num3 = 5

// +
// console.log(10 + 5)
// console.log(num1 + num2)

// -
// console.log(10 - 5)
// console.log(num3 - num1)

// *
// console.log(2 * 10)
// console.log(num2 * num3)

// /
// console.log(8 / 2)
// console.log(num3 / num1)

// **
// console.log(2 ** 2)
// console.log(num3 ** 2)

// %
// console.log(6 % 6)
// console.log(num3 % num1)

// ++
// console.log(num1 + 1) // tampilkan dulu baru tambah
// console.log(num1) // tampilkan hasil tambah
// console.log(++num1) // tambah dl baruu tambah

// --
// console.log(num3--)
// console.log(num3)
// console.log(--num3)

// num1 += num2
// console.log(num1)

// Conditional Statement

// let num1 = 10, num2 = 50;

// console.log("Belajar Conditional")

// if (num1 > num2) {
//     console.log("Kondisi if benar")
// }else if(10 == 10) {
//     console.log("Kondisi if else benar")
// } else {
//     console.log("Kondisi seluruh if salah")
// }

// Comparison Operator
// let var1 = 10, var2 = "10"

// if(var1 == var2) {
//     console.log("if 1 benar")
// }

// if(var1 === var2) {
//     console.log("If 2 benar")
// } else {
//     console.log("If 2 salah")
// }

// if(var1 != var2) {
//     console.log("if 1 benar")
// }

// if(var1 !== var2) {
//     console.log("If 2 benar")
// }

// let var3 = 25, var4 = 25

// if(var3 >= var4) {
//     console.log("If 1 benar")
// }

// if(var3 <= var4) {
//     console.log("If 2 benar")
// }

// Logical Operator
// let var1 = 10, var2 = 30, var3 = 50

// if(!(10 > 30)) {
//     console.log("If bener")
// }else {
//     console.log("if salah")
// }

//Menegcek angka diantara var1 dan var3

// if(var2 < var3) {
//     console.log("bener var2 < var3")
// }
// // true
// if (var2 > var1 || var2 < var3) {
//     console.log("Bener var2 berada diantara var1 dan var3")
// }

// To-do list
const list = document.getElementById("list")

function onFormSubmit(e) {
    e.preventDefault()
    const inputValue = e.target.children[0].value

    list.appendChild(createListItem(inputValue))
}

function deleteListItem(e) {
    const parent = e.target.parentElement
    list.removeChild(parent)
}

function createListItem(inputValue) {
    const item = document.createElement("div")
    item.innerHTML = `
    <div class="list-item-detail">
    <input type="checkbox"  />
    <span>${inputValue}</span>
    </div>
    <button onclick="deleteListItem(event)">X</button>
    `
    return item
}
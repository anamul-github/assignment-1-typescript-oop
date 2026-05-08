//Problem 1: Create a TypeScript function filterEvenNumbers that accepts an array of numbers and returns a new array containing only the even numbers.

const numbers = [1, 2, 3, 4, 5, 6]

function filterEvenNumbers(numbers: number[]): number[] {
    const evenNumbers: number[] = []
    for (const number of numbers){
        if(number % 2 === 0) {
            evenNumbers.push(number);
        }
    }
    return evenNumbers;
}

//Problem 2: Write a function reverseString that takes a string as input and returns the reversed version of that string.

const word = 'typescript';

function reverseString(text: string): string {
    let reversed = "";
    for(let i = text.length-1; i>=0; i--) {
        reversed += text[i];
    }
    return reversed;
}

//Problem 3: Define a union type StringOrNumber and create a function checkType that uses type guards to return "String" if the input is a string or "Number" if the input is a number.

type StringOrNumber = string | number;

function checkType(value: StringOrNumber): string {
    if (typeof value === "string") {
        return "String"
    } else {
        return "Number"
    }
}

//Problem 4: Write a generic function getProperty that takes an object and a key, then returns the value of that key. Use constraints to ensure the key exists on the object.

function getProperty< T extends object> (object: T, key: keyof T) {
    return object[key];
}

//Problem 5: Define an interface Book with properties title, author, and publishedYear. Create a function toggleReadStatus that accepts a Book object and returns a new object with an added isRead property (boolean), defaulting to true.

interface Book {
    title: string;
    author: string;
    publishedYear: number;
}

function toggleReadStatus(book: Book) {
    return {
        ...book,
        isRead: true
    }
}

//Problem 6: This is problem 6: Create a class Person with a name and age. Then, create a subclass Student that adds a grade property. Include a method getDetails in the Student class that returns a string with the student's name, age, and grade.

class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name= name;
        this.age= age;
    }
}

class Student extends Person {
    grade: string;

    constructor(name: string, age: number, grade: string) {
        super(name, age);
        this.grade = grade;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
    }
}

//Problem 7: Create a function getIntersection that takes two arrays of numbers and returns a new array containing only the elements that are present in both arrays.

function getIntersection(arr1: number[], arr2: number[]): number[] {
    const commonNumbers: number[] = [];
    for (const number of arr1) {
        if (arr2.includes(number)) {
            commonNumbers.push(number);
        }
    }
    return commonNumbers;
}




// Problem 1

const filterEvenNumbers = (array: number[]): number[] => {
    return array.filter(num => num % 2 === 0);
}

// Problem 2

const reverseString = (str : string ): string =>{
    const reversed : string = str.split("").reverse().join("")
    return reversed;
}

// Problem 3

type StringOrNumber = string | number;

const checkType = (x: StringOrNumber): "String" | "Number" => {
    if (typeof x === "string") {
        return "String";
    } else {
        return "Number";
    }
}


// Problem 4

const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
  return obj[key];
}


// Problem 5

interface Book {
    title: string
    author: string
    publishedYear: number
    isRead?: boolean
}

const toggleReadStatus = (book: Book ): Book => {
    if("isRead" in book){
        return {...book, isRead:!book.isRead};
    }
    else{
        return { ...book, isRead: true };
    }
}


// Problem 6

class Person{
    name: string;
    age : number;

    constructor(name: string, age: number){
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade : string;

    constructor(name: string, age: number, grade:string){
        super(name, age);

        this.grade = grade;
    }

    getDetails(){
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
    }
}

// Problem 7

const getIntersection=(arr1 : number[], arr2: number[]):number[]=>{
    return arr1.filter(num=> arr2.includes(num))
}

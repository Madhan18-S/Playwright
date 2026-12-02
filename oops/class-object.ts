//oops-- object oriebted programming system

// class -- blueprint of the object
// object -- instance of class


/*class Student{
    name:string;
    age:number=27;

    constructor(name:string){
        this.name=name
    }

    greet(){
        console.log(this.name)
        console.log(this.age)
    }

    dispaly(fisrtName:string){
        console.log(fisrtName)
    }

}

const student = new Student('Sriram')
student.greet()
student.dispaly('Madhan')*/


// four pillars

// encapsulation
// Inheritance
// Polymorphism
// abstraction


// encapsulation  -- do not allow direct access to the varaible(public/private/protected)

/*class BankAccount{
    private balance:number=1000;
   
   deposit(amount:number){
    this.balance +=amount;

   }
   getBalance(){
        return this.balance;   //return -- send value back to the function
   }
}

const account= new BankAccount()
account.deposit(500)
console.log(account.getBalance())
*/


// Inheritance

/*class Vehicle{     //Parent class
    start(){
        console.log("Vehicle Started..")
    }
}

class Car extends Vehicle{    // child class   -- inherting the parent class
    drive(){
        console.log('Car is Driving')
    }
}

const car=new Car();
car.start()
car.drive()
car.drive()
car.start()*/


// Polymorphism  - same name can behave differntly in different situation

/*class Animal{
    makeSound(){
        console.log("Make Sound")
    }
}
class Dog extends Animal{
    makeSound() {
        console.log("Barks")
    }
}
// class Cat extends Animal{
//     makeSound(){
//         console.log('Meows')
//     }
// }

// const dog = new Dog()
// dog.makeSound()
// const cat= new Cat()
// cat.makeSound()*/

// // Abstraction  -- hiding implementation details and showing its essential

// abstract class Payment{

//     abstract pay(amount:number):void;

//     recepit(){
//         console.log("Payement recipt Received")
//     }
// }
// class UPIPayment extends Payment{
//     pay(amount: number): void {
//         console.log("Paid Through UPI",+amount)
//     }
// }

// const payment= new UPIPayment();
// payment.pay(1000)
// payment.recepit()

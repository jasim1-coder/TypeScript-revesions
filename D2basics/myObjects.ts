const User = {
    name: "jasim",
    email : "j@gmai.co,",
    isActive:true
};

// function createUser({name,isPaid}:{name: string, isPaid: boolean}){}

let newUser = {name: "hitesh", isPaid:false, email:"j@j.com"};

// createUser(newUser)

// function createCourse():{name: string, isPaid: boolean}{
//     return {name : "reactjs", isPaid:true}
// }




// type User ={
//     name: string,
//     email : string,
//     isActive : boolean
// }

// function createUser(user: User): User {
//     return {name: "", email: "", isActive: true}
// }

// const user1 : User = {
//     name :"jasim",
//     email: "ja@gmail.com",
//     isActive:true
// }
// createUser({name: "", email: "", isActive: true});
// createUser({name: user1.name, email: user1.email, isActive: user1.isActive});



type User ={
    readonly _id: number,
    name: string,
    email : string,
    isActive : boolean,
    creaditcard?: number

}

const user1 : User = {
    _id : 1234,
    name :"jasim",
    email: "ja@gmail.com",
    isActive:true
}

user1.email = "j@j.com";
// user1._id = 3456;

type CardNumber = {
    cardNumber : string
};
type CardDate = {
    CardDate : string
};

type cardDetails = CardNumber & CardDate & {
    cvv : number
}


const card1 : cardDetails = {
    cardNumber : "12345",
    CardDate : "12/37",
    cvv : 23
}

export {}
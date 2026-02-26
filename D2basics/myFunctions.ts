
function addTwo(num : number) : number{
    return num + 2;
    // return "hello";
}

function getUpper(val:string){
    return val.toUpperCase();
}

function signUpUser(name: string, email:string, password:string, isPaid:Boolean){};

let loginUser = (name:string , email:String, isPaid:Boolean = false) => {}

let myValue = addTwo(5);
getUpper("jasim");
signUpUser("jasim","jasim@gmail.com","jasim123",true);
loginUser("J","J@G.COM");

// function getValue(myVal : number) : {
//     if(myVal > 5){
//         return true;
//     }
//     return "200 OK";
// }

const getHello = (s: string):string => {
    return "";
}

const heros = ["thor", "spirderman", "ironman"];
// const heros = [1, 2, 3];

heros.map((hero) : string => {
    return `heroo is ${hero}`
})

function consoleError(msg:string) : void{
    console.log(msg);
}
function handleError(msg:string) : never{
    throw new Error(msg);    
}

export {};
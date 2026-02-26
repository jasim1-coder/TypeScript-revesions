let score: number | string = 33

score = 88;
score = "99";

// type User ={
//     id: number,
//     name: string,
// }
type Admin ={
    id: number,
    UserName: string,
}

let jasim : User | Admin = {id:1000, name :"jasim"};
jasim = {UserName: "mj", id:123}


// function getDbId(id:number | string){
//     //making some API CALLS
//     console.log(`DB id is: ${id}`)
// } 

getDbId(3);
getDbId("35");


function getDbId(id:number | string){
    if(typeof id !== "number"){
            id.toUpperCase();
    }
} 


//arrays
const data : number[] = [1,2,3,4]
const data2 : string[] = ["1","2","3","4"]
const data3 : (string | number)[] = ["1","2","3",5]


let statuss : "orderd" | "shipped" | "deliverd";
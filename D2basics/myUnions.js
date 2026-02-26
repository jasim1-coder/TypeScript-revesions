var score = 33;
score = 88;
score = "99";
var jasim = { id: 1000, name: "jasim" };
jasim = { UserName: "mj", id: 123 };
// function getDbId(id:number | string){
//     //making some API CALLS
//     console.log(`DB id is: ${id}`)
// } 
getDbId(3);
getDbId("35");
function getDbId(id) {
    if (typeof id !== "number") {
        id.toUpperCase();
    }
}
//arrays
var data = [1, 2, 3, 4];
var data2 = ["1", "2", "3", "4"];
var data3 = ["1", "2", "3", 5];
var statuss;

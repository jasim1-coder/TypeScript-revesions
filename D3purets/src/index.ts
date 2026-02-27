// class User {
//     email: string
//     name : string
//     readonly city : string = "Jaipur"
//     constructor(email: string, name: string){
//         this.email = email;
//         this.name = name;
//     }
// }
class User {

    protected _courseCount = 1

    readonly city : string = "Jaipur"
    constructor(
        public email: string,
        public name: string
    ){
    }

    private deleteToken() {
        console.log("Token Deleted");
        
    }

    get getAppleEmail():string{
        return `Apple${this.email}`
    }

    get getCourseCount() : number {
        return this._courseCount
    }

    set courseCount(courseNum : number){
        if(courseNum <= 1){
            throw new Error("courseCoutn should be more than 1")
        }
        this._courseCount = courseNum ;
    }
}

const jasim = new User("j@j.com","jasim")



class subUser extends User {
    isFamily : boolean = true;
    changeCourseCount(){
        this._courseCount = 9;
    }
}


// jasim.deleteToken()

export {}
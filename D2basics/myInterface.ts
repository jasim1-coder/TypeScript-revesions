interface  User{
    readonly dbId: number
    email : string,
    userId: number,
    googleId?: string,
    // startTrail: () => string
    startTrails():string,
    getCoupon(couponname:string,value : number) : number
}

interface User{
    githubToken : string
}

interface Admins  extends User{
    role: "admins" | "ta" | "learner"
}

const  hitesh : Admins = 
                    {                         
                    dbId:8009 , 
                    email:"h@h.com",
                    userId:6675 , 
                    role: "admins",
                    githubToken : "github",
                    startTrails: () => {return "trails started"},
                    getCoupon : (name : "hitesh",off : 10) => {
                        return off;
                    }
                  }
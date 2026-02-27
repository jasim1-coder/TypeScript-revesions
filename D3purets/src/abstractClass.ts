// interface TakePhoto {
//     cameraMode : string
//     filter : string
//     burst : number
// }

// interface Story{
//     createStory() : void
// }

// class Instagram implements TakePhoto{
//     constructor(
//         public cameraMode : string,
//         public filter : string,
//         burst : number

//     ){}
// }

abstract class TakePhoto {
    constructor(
      public  cameraMode : string,
        public filter : string
    ){}
  
   abstract createStory() : void
   getStatusTime():number{
    return 10;
   }
}

class Instagram extends TakePhoto{
    constructor(
        public cameraMode : string,
        public filter : string,
        public burst : number
    ){
        super(cameraMode,filter)
    }
    createStory():void{
        console.log("Story created");
    }
}


const Insta = new Instagram("Video","VIVID",0)
Insta.getStatusTime()
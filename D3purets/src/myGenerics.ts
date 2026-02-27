const score : Array<number> = [] ;
const names : Array<string> = [] ;

function identityOne(val:boolean | number) : boolean | number{
    return val
}
function identityTwo(val : any) : any {
    return val
}

// function identityThree<Type>(val : Type) : Type {
//     return val
// }
function identityThree<Type>(val : Type) : Type {
    return val
}
identityThree(3)




function getSearchItems<T>(products : T[]) : T {
    return products[0]
}

const getSearchItemsArrow = <T,>(products : T[] ): T => {
    const myIndex = 6 ;
    return products[myIndex]
}

export {}
// // for loop
// // print "web - development"10 times using for loop.
// //calculate the sum of 1 to 10 (using for loop).

// for(let i = 0;i<10;i++){
//     console.log("web - development")

// }

// let a = 0
// for(let i = 1; i < 10; i++){
//     console.log(a = i + a);
// }

// do while loop
//print devlopement 5 times useing do while.
let i = 1;
do{
    console.log("developement")
    i++

}while(i <= 5)

    //note :- statement will print one timenthen it will check the condition

    // i= 1
    // i = 2 ,devlopement
    // i = 3 ,developement
    // i = 4, developement
    // i = 5 , developement

    // for of loop


    // let str ="web developement"
    // let arr =[67,90,43,65,32,20,39]
    // let size = 0 
    // for(let i of arr){
    //     console.log(i)
    //     size++
    // }
    // console.log("size of the given array is ",size)


    // for in loop

    let student = {
        name : " brajesh",
        age : 24,
        cgpa : 9.9,
        ispass : true,
        carrier :"fabolous",
    }
    for ( let i in student){
        console.log(" key=",i,"values=", student[i])
    }



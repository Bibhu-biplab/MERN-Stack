// array ->
// let arr = [24,75,80,74,20,12,34,90,40]
// console.log(arr)
// console.log(arr.length)
// console.log(arr[0])
// console.log(arr[1])
// console.log(arr[7])
// console.log(arr[4])
// console.log(arr[2])

//loop over an array

//let heros = ["iron man" , "captain america", "thor"]
// for (let i = 0; i < heros.length;i++){
//     console.log(heros[i])
// }

// for( let i of heros){
//     console.log(i)
// }



// array of methods

// let food items =[ burger,pizza,chicken,masala pampad,mutton,dahibara]
// console.log(fooditems)
// fooditems.push("dahibara")
// console.log(fooditems)
// fooditems.pop()
// console.log(fooditems)
// fooditems.unshift("chicken")
// console.log(fooditems)
// fooditems.shift("burger")

// to string 

// let marks = [70,78,90,89,]
// console.log(marks)
// let

// concat -->>

// let food = ["burger" , "momos" , "pani puri" , "chicken"]
// let drink = ["cooldrink" , "milk" , "wine" , "chicken shoup"]
// let veg = ["carrot" , "cucumber" , "patato" , "tomato"]
// let res =[food.contact]

//slice

// let arr = [23,45,46,23,32,54,53,52,]
// console.log(arr.slice(3,6))
// console.log(arr.slice(4,5))
// console.log(arr.slice(2,6))
// console.log(arr.slice(3,7))


//  splice ->>

// let  months = ["january" , "march" ,"april" , "june" ]
// console.log(months)
// // months.splice(1,0, "feb")
// // console.log(months)
// // months.splice(4,0, "may")
// // console.log(months)
// months.splice(0,1,)
// console.log(months)


//practice question ->
// 1. for an given array wit markas of student -> [78,90,54,32,98,25,70].
// find the average mark of the student.

// 2. for a given array with piece of 5 times -> [789,543,590,432,489].
// all items have an ofer of 10% of them. change the aray to store final price after applying Offer.

//answer -->>>
//q--->>1

// let arr = ["78" , "90" , "54" , "32" , "98" , "25" ,"70"]
// let sum = 0
// for(let i=0;i<arr.length;i++)
// {
//     sum = sum + arr[i];
// }

// let avg = sum/arr.length;
// console.log(avg)

// // Q-2 ---->

// let items = [789,543,590,432,489]
// let i = 0;
// for (let val of items){
//     console.log(`value of index ${i} = ${val}`); //initial value
//     let offer = val/10;
//     item[i] = items[i] - offer;
//     console.log(`value after offer = ${items[i]}`); //discounted value
//     i++
// }

function countvowels(str){
let coount = 0;
const vowels = "a,e,i,o,u"
for(let =0;i<str.length;i++){
    if(vowles.includes(str[i])){
        count++;
    }
    return count;
}
}
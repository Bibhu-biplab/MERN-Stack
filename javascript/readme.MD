Javascript :
- javascript is used for building logics of aweb page.
- javascript is a high level programming language, used in both client side (frontend) as well as server side (backend).
- javascript comes from echma script so we see the latest verson of javascript is ES16.
- the latest verson of javascript is ES16.
- Node js is the runtime enviornment of javascript.

Variable in javascript :

- variable is a container to store some digital data inside it.
- in javasript there are 3 types of variable are there.

1. VAR :
var is a type of variable which is used for changing the variable value in last stage.
- var is used in older browser so now in these days we will dont use the most of cases.

2. LET :
- let is type of variable which is alo used for changing the variable value in latter stage.
- let is ablock scope/function scope so we have been used let most of the cases.
3. CONST :(constant)
 

 rules for creating the variable name:

 - variable names are case sensitive "a" & "A" are different.
 - only letter,digit,underscore & special character($,__) should be the 1st charcter only.
 ex. for, while , var ,let ,console

 DATATYPE IN JAVASCRIPT :
- data type is an attribute associated with a piece of data that tells a computer system how to interprit its value.
- in a datatype we used "typeof" operator to know , what type of data it is.
- mainly in javascript there are 2 types are there..

1. primitive datatype:
- in javascript thee are 7 type of primitive data types are there.
1. number = 
2. boolean = 
3. undefined = the data is nopt define
4. null = nothing
5. bigint = big integer value
6. 
7. symbol = in symbol we got one symbol of more

2. reference / non-primitive datatpe:

- referencedatatype are the type of datatype which can hold multiple element in a single frame.
- there are 3 type of reference datatypes are there.








OBJECT--->>>

    - object is reference datatype where we can store more than one element in a single frame.
    -  mainly objects are workiing on (key : value)pair.
    ex:-
    let hari = {
        "name" : "biku babu"
        "ph no" : 7894242299
    }



FUNCTION----->>>
function is a block of code that perform specific task.
- function reduce our code complexity, time & space complexity.
- syntax-->>

     function creation---->>>
 function my_schedule(){ 
    console.log()
    }   


OPERATOR IN JS---->>>




- OPERATOR ARE KEY


    1. arithmatic operator ->(+,-,*,/,%,**)
    2. assignment operator ->(=,+=,*=,/=,%=,**=)
    3. compraision operator ->(==,!=,)
    4.logical oerator
    5. unary operator 


    CONDITIONAL STATEMENT -->>
     
     -  to implement some condition in the code.
     - there are 3 types of conditional statement are there...
         1. if - condition
         - if condition is true then statement is true.
         - syntax
         if(condition){
            statement
         }
         2. if - else condition

         - if condition is true then statement is true otherwise false.
         - syntax -->>
         if(condition){
            statement
            }
            else{
                statement
            }

            3. if - elif condition

            - its check the condition  multiple times



            loops in javascript --->>

            - lopps are used to execute a piece of code again & again
            - there are 5 ypes of loop are there...

            1. for loop
            -syntax :-
            for(initializaton;condition;updation){
                statement
            }
            ex :-
            we wantprint java script 5 times...
            for(let i = 1 ; i<= 5; i++){
                console.log("javascript)
            }
            2. while loop --- >

            - 
            3. do - while loop
            4. for - in loop :- it iterates on string & array
            5. for - of loop :- it iterates on objects


            string in java script --- >>>
            
            - basically stringb is a sequential of character used to represent text.
            - create a string -> let str = "web bocket"
            - we calculate the string length -> str.length prperty
            - we calculate the string index -> str[0], str[1], str[2]....

                    - string literals and interpolation ->

                    string literals :-

                    - its a way to have embeded expression in string.
                    - its denoted by symbol ``       

                    string interpolation :-

                    - to create a string by doing substitution of placeholder.
                    -ex:- string


                    escape symbol in string :-

                    string methods :-
                    - str.touppercase()
                    - str.tolowercase()
                    - str.trim()
                    - str.slice(start, (end-1))
                    -  str1.contact(str2)
                        



ARRAY IN JAVA SCRIPT --->>>>
-
- array is a collection of items.
- ex, let arr["iron man" , "captain america", "thor"]
- array index starts from "0".
- indexing of array -> arr[0],arr[1]..etc.

     - looping over an array->
       
       - loop -> iteration
       - syntax -> {
        for(let i=0)
       }


       1.push() ->  add an element to end of an array
       2. pop() -> remove from the end of an aray
       3.tostring() -> convert array to string
       4. concat() -. add to or more aray
       5.unshift()
       6.shift()
       7. slice()
       8.splice()


       FUNCTION IN JAVA SCRIPT :-

       - it is a block of code that perform specific task , can be invoked or called whenever we need.
       - ex:- (in -build function)

       1. console,log ("hello) --> in this code.log() is a function.
       2. "abc".touppercase( ) --> in this code .touppercase( is function)
       3. [123].push(4 )--> in this code .push()

       - there are 2 types of function 
       1 normal function 
       2 type a function
       //function creation ->

       function function_name(){
        //do some task
       }

       //function calling
       ->
       function_name()
---> type b function --->>>
//function creation
           
          function function_name(parameter_1 , parameter_2){
            //do some task
          }

          // function calling ->
          function_name(arg_1 ;arg_2)


       2. arrow function
         
         - it is a compact way of writing a function.
         - it uses map()function to retrivr thr beckend data ,filter() function filterise our data etc....

         // function creation-->

         const function_ name =(parametr1,parameter2)

         practice question-->
         1. create a function using the "function" keyword that takes a strig as an argument & return the number of vowles in that string.(tcs)

          map method/function in js  -:

          -map doesnot change the original array.
          -itdoesnot execute the function empty array.
          -syntax-->
               arr.map(callbackfunction(value,index,array))

               filter method/function in js -->>

               -create a new array of element that gives true for a condition/filterization.
               -ex -> all even arr innthe given digits.
               let newarr = ar.filter((val)) =>{
                return val % 2 === 0;

               }
    
    for each loop in array:
    -arr.foreach
    )

                               ----- ADVANCE JAVA SCRIPT ------

    1.DOM
    - dom stands for document object object model.
    -when a web page is loded, the browser create a document object model of that page.
    - the html dom model  is constructed as a tree like structure.
    windows -> document -> html -> head -> meta tags & title -> body ->h1,h2,img etc....

    Q- why we used dom in js ?
 ans - java script can change all the html element in the page.
    - js can create ,delete or edit any html page directly through dom.
    - js can also acess css styling directly.
    window object --->
    - the window represents an open window in a browser.
    - it is a browser object & it autometically created by browser.
    - it is also a global object with lots of properities and method.
    DOM MANIPULATION -->
    1, SELECTING WITH ID -> document.getelementbyid("my ID)
    2.selecting with class --> document.getelementsbyclassname("myclass).
    3. selecting with tag --> document.getelementsbytagname("p").
    4. query selector--> document . queryselector(""id/class/tag)
                     --> document.queryselectorAll("id/class/tag")
     5. ATTRIBUTES -->>
                     - getattributes(attr) -> to get the attribute value
                     - setAttribute(attr,value)->to set the attribute value
      6.INSERT ELEMENT --->
                    - node.append(ele) -->adds at the end of the node(inside)
                    - node.prepend(ele) -->add at the start of the node(inside)
                    - node.after(ele) --> adds after the node(outside)
                    - node.before(ele)--> adds before the node(out side)
      7.
    2.EVENT & EVENT HANDLING
    3. sync & async code (promise,.then,.catch,async & await)
    4. AOI handling

    event in javascript : -
    the change in the state of an object is known as event.
    - some famous events are...

    1- mouse events(click,dbclick,onmouseover)
    2- keyboard event(keypress,keyup,key down)
    3- 
    event handling :-

    - syntax :
    node.event = ()
    //handle here
    }

    event object-
    - it is a special;object that has details about the event.
    

    practice task - >

    create a toggle button that changes the screen to ark mode when clicked & light mode when clicked again.

    

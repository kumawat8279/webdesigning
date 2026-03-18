//  Q1. what do mean by variabls and how to  declare the variables. -->
//       Q2. what do mean by operators and types of operators with examples. -->
//       <!-- Q3 what do mean by functions how to declare the function function parameter and argument with example. -->
        
//       <!-- ANSWERS  -->

//       ANSWER 1.  variable is like a container. it is used to store the vales and data.

    //   exa
        // let a = 10;
        //  document.writeln(a);

    //    how to  declare the variable = 

    //    general rules of variable = 

    //    1. variable  cannot start with number.
    //    2. variable can start with underscore and alphabet.
    //    3. cannot are case senstive.
    //    4. variable cannot contain extra space.

    // ANSWER 2.  operator is like a symbol  it is used to perform the mathematical operation.

    // types of operator:

    // 1 assignment operator : 

    // let a = 6;
    // let b = 7;
    // c = a += b;
    // document.writeln(c)

    // 2. airthmetic operator :  it contain + ,- ,* ,/.

    // let a = 10;
    // let b = 5;
    // c = a*b;
    // document.writeln(c )

    // 3. logical operator : 

    // and operator if all condition is true  then written true
    // let a = 50;
    // let b = 60;
    // document.writeln(a<b && b>a)

    // or operator : if one true then written true.

    // let a = 10;
    // let b = 20;
    // document.writeln(a<b || a<b)

    // not operator : 

    // let a = 20;
    // let b = 30;
    // document.writeln(!(a<b))


    // 4. comparison :  it is ues to compare the vales.

    // let a = 20;
    // let b = 30;
    // document.writeln(a<=b)


    // ANSWER 3 :  function is a block of code it  will be run when call the function and it is reuserable code.

    // syntax 

    // function functionname{
    //     code to be execute
    // }
    // call()
       

    // example :  
    
    //  function groot(){
    //     document.writeln("hello niharika")
    //  }

    //  groot()

    // parameter : parameter is used to acces the information , value , data it is declare in the parenthesis() when define the  function name.

    // argument :  argument is define when declare the function call.


    // function groot(name){  //parameter
    //     document.writeln(name)
    // }

    // groot("jyoti") // (argument)


// for(i=1; i<=7; i++){
//     for(j=1; j<=4; j++){
//         if(j==1)
//         document.writeln("*")
//     document.writeln("&nbsp;&nbsp")
//     }
// document.writeln("</br>")
// }


// loops
//  1. 

// i=1
// while(i<=7){
//     j=1 
//     while(j<=4){
//         if((j==1) || (i==2 && j==2) || (i==3 && j==2)||(i==4 && j==2) || (i==5 && j==2)|| (i==6 && j== 2) ||(i==3 && j==3) || (i==4 && j==3) ||(i==5 && j==3)||(i==4 && j==4))
//         document.writeln("*")
//     else {
//         document.writeln("&nbsp;&nbsp")
//     }
//     j++
//     }
//     document.writeln("</br>")
//     i++
// }

// 2 
// i=1;
// while(i<=9){
//     j=1;
//     while(j<=9){
//     if((i==1 && j==5)||(i==2 && j==4)||(i==3 && j==3)||(i==4 && j==2)||(i==5 && j==1) ||(i==6 && j==2)||(i==7 && j==3)||(i==8 && j==4)||(i==9 && j==5)||(i==2 && j==6)||(i==3 && j==7)||(i==4 && j==8)||(i==5 && j==9)||(i==6 && j==8) ||(i==7 && j==7)||(i==8 && j==6)||(i==9 && j==5)){
//         document.writeln("*")
//     }
//     else{
//         document.writeln("&nbsp;&nbsp")
//     }
//     j++
//     }
//     document.writeln("</br>")
//     i++
// }


// 3
// i=1;
// while(i<=6){
//     j=6;
//     while(j>i){
//         document.writeln("&nbsp;&nbsp")
//         j--
//     }
//     k=1;
//     while(k<=8){
//         document.writeln("*")
//         k++
//     }
//     document.writeln("</br>")
//     i++
// }

// i=1;
// while(i<=6){
//     j=1;
//     while(j<=i){
//         document.writeln("&nbsp;&nbsp")
//         j++
//     }
//     k=1;
//     while(k<=8){
//         document.writeln("*")
//         k++
//     }
//     document.writeln("</br>")
//     i++
// }
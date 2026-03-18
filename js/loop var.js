
// 1.

// for(i=1; i<=5; i++){
//     for(j=1; j<=5; j++){
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(k=1; k<=4; k++){
//         document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// i=1
// while(i<=5){
//     j=1
//     while(j<=5){
//         document.writeln("&nbsp; &nbsp")
//         j++
//     }
//     k=1
//     while(k<=4){
//         document.writeln(i)
//         k++
//     }
//     document.writeln("</br>")
//     i++
// }

// i=1
// do{
//     j=2
//     do{
//         document.writeln("&nbsp; &nbsp")
//         j++
//     }while(j<=5)
//         k=1
//         do{
//             document.writeln(i)
//             k++
//         }while(k<=4)
//     document.writeln("</br>")
//     i++
// }while(i<=5)

// 2.

// for(i=1; i<=7; i++){
//     for(k=1; k<2; k++){
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(j=1; j<=i; j++){
//         document.writeln(i)
//     }
//     document.writeln("</br>")
// }

// i=1
// do{
//     k=1
//     do{
//         document.writeln("&nbsp; &nbsp")
//         k++
//     }while(k<2)
//     j=1
//     do{
//         document.writeln(i)
//         j++
//     }while(j<=i)
//     document.writeln("</br>")
//     i++
// }while(i<=6)

    // i=1
    // while(i<=7){
    //     j=1
    //     k=1
    //     while(k<2){
    //         document.writeln("&nbsp; &nbsp")
    //         k++
    //     }
    //     while(j<=i){
    //         document.writeln(i)
    //         j++
    //     }
    //     document.writeln("</br>")
    //     i++
    // }
// 3.
// for(i=1; i<=6; i++){
//     for(j=6; j>i; j--){
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(k=1; k<=i; k++ ){
//         document.writeln(i)
//     }
//     document.writeln("</br>")
// }

// i=1
// while(i<=6){
//     j=6
//     while(j>i){
//         document.writeln("&nbsp;&nbsp")
//     }j--
//     k=1
//     while(k<=i){
//         document.writeln(i)
//         k++
//     }
    
//     document.writeln("</br>")
//     i++
// }


// 4.
// for(i=6; i>=1; i--){
//     for(k=6; k>i; k--){
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(j=1; j<=i; j++){
//         document.writeln(i)
//     }
//     document.writeln("</br>")
// }

// i=6;
// while(i>=1){
//     k=6
//     while(k>i){
//         document.writeln("&nbsp;&nbsp")
//     }k--
//     j=1
//     while(j<=i){
//         document.writeln(i)
//     }j++
//     document.writeln("</br>")
// }i--

// 5.
// for(i=6; i>=1; i--){
//     for(k=1; k>i; k++){                            
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(j=1; j<=i; j++){
//         document.writeln(i)
//     }
//     document.writeln("</br>")
// }

// 6.
// for(i=1; i<=9; i++){
//     for(k=1;k<=i; k++){ 
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(j=1; j<=i; j++){
//         document.writeln(i)
//     }
//     document.writeln("</br>")
// }

// 7.
// for(i=1; i<=5; i++){
//     for(k=1; k<=i; k++){
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(j=1; j<=6; j++){
//         document.writeln(i)
//     }
//     document.writeln("</br>")
// }

// 8.
// for(i=1; i<=6; i++){
//     for(k=6; k>=i; k--){
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(j=1; j<=6; j++){
//         document.writeln(i)
//     }
//     document.writeln("</br>")
// }

// i=1;
// while(i<=6){
//     k=6;
//     while(k>=i){
//         document.writeln("&nbsp;&nbsp")
//         k--
//     }
//     j=1;
//     while(j<=6){
//         document.writeln(i)
//         j++
//     }

//     document.writeln("</br>")
// i++
// }

i=1
do{
    j=6
    do{
        document.writeln("&nbsp; &nbsp")
    j--
    }while(j>=i)
    k=1
    do{
        document.writeln(i)
        k++
    }while(k<=7)
    
    document.writeln("</br>")
    i++
}while(i<=5)
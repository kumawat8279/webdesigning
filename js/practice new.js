// for(i=1; i<=6; i++){
//     for(j=1; j<=7; j++){
//         document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// i=1
// while(i<=5){
//     j=1
//     while(j<=8){
//         document.writeln("*")
//         j++
//     }

//     document.writeln("</br>")
//     i++
// }
// i=1
// while(i<=5){
//     j=1
//     while(j<=8){
//         document.writeln(j)
//         j++
//     }

//     document.writeln("</br>")
//     i++
// }
// for(i=1; i<=7; i++){
//     for(j=1; j<=i; j++){
//         document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// for(i=5; i>=1; i--){
//     for(j=1; j<=i; j++){
//         document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// i=6;
// do{
//     k=1
//     do{
//         document.writeln("&nbsp;&nbsp")
//         k++
//     }while(k<=5)
//     j=1
//     do{
//         document.writeln("*")
//         j++
//     }while(j<=i)
//     document.writeln("</br>")
//     i--
// }while(i>=1)

// for(i=7; i>=1; i--){
//     for(k=6; k>=i; k--){
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(j=1; j<=i; j++){
//         document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// i=7
// do{
//     k=7
//     do{
//         document.writeln("&nbsp;&nbsp")
//         k--
//     }while(k>=i)
//     j=1
//     do{
//         document.writeln("*")
//         j++
//     }while(j<=i)
//     document.writeln("</br>")
//     i--
// }while(i>=1)

// for(i=1; i<=5; i++){
//     for(k=1; k<=i; k++){
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(j=1; j<=5; j++){
//         document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// for(i=1; i<=5; i++){
//     for(k=5; k>i; k--){
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(j=1; j<=5; j++){
//         document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// for(i=1; i<=5; i++){
    
//     for(j=5; j>i; j--){
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(k=1; k<=2*i-1; k++){
//         document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// piramid
// for(i=1; i<=5; i++){
    
//     for(j=5; j>i; j--){
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(k=1; k<=2*i-1; k++){
//         document.writeln(k)
//     }
//     document.writeln("</br>")
// }

// piramid
// for(i=1; i<=5; i++){
//     for(j=1; j<=i; j++){
//         document.writeln("&nbsp;&nbsp")
//     }
// for(k=1; k<=2*i-1; k++){
//     document.writeln("*")
// }
//     document.writeln("</br>")
// }
// piramid
// for(i=11; i>=1; i--){
//     for(j=11; j>i; j--){
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(k=1; k<=2*i-1; k++){
//         document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// for(i=1; i<=10; i++){
//     for(j=1; j<=i; j++){
//         document.writeln("*")
//     }
//     for(k=18; k>2*i-2; k-- ){
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(j=1; j<=i; j++){
//         document.writeln("*")
//     }

//     document.writeln("</br>")
// }



// for(i=6; i>=1; i--){
//     for(j=1; j<=i; j++){
//         document.writeln("*")
//     }
//     for(k=10; k>2*i-2; k-- ){
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(j=1; j<=i; j++){
//         document.writeln("*")
//     }
//     document.writeln("</br>")
// }

for(i=1; i<=9; i++){
    for(j=1; j<=9; j++){
        if((i==1 && j==5)||(i==2 && j==4)||(i==3 && j==3)||(i==4 && j==2)||(i==5 && j==1) ||(i==6 && j==2)||(i==7 && j==3)||(i==8 && j==4)||(i==9 && j==5)||(i==2 && j==6)||(i==3 && j==7)||(i==4 && j==8)||(i==5 && j==9)||(i==6 && j==8) ||(i==7 && j==7)||(i==8 && j==6)||(i==9 && j==5))
        document.writeln("*")
    else{
        document.writeln("&nbsp;&nbsp")
    }
    }
    document.writeln("</br>")
}

for(i=1; i<=5; i++){
    for(j=1; j<=i; j++){
    document.writeln("&nbsp;&nbsp")
    }
    for(k=1; k<=7; k++){
        document.writeln("*")
    }
    document.writeln("</br>")
}

for(i=1; i<=5; i++){
    for(j=5; j>i; j--){
        document.writeln("&nbsp;&nbsp")
    }
    for(k=1; k<=7; k++){
        document.writeln("*")
    }
    document.writeln("</br>")
}

for(i=1; i<=5; i++){
    for(j=5; j>i; j--){
        document.writeln("&nbsp;&nbsp")
    }
    for(k=1; k<=5; k++){
        document.writeln("*")
    }
    document.writeln("</br>")
}
for(i=1; i<=5; i++){
    for(j=1; j<=i; j++){
        document.writeln("&nbsp;&nbsp")
    }
    for(k=1; k<=5; k++){
        document.writeln("*")
    }
    document.writeln("</br>")
}

for(i=1; i<=7; i++){
    for(j=1; j<=4; j++){
        if((j==1)||(i==2 && j==2)||(i==3 && j==2)||(i==4 && j==2)||(i==5 && j==2) ||(i==6 && j==2)||(i==3 && j==3)||(i==4 && j==3)||(i==5 && j==3)||(i==4 && j==4))

        
        document.writeln("*")
    }
    document.writeln("</br>")
}

for(i=1; i<=7; i++){
    for(j=1; j<=4; j++){
        if((j==4)||(i==4 && j==1)||(i==3 && j==2)||(i==4 && j==2)||(i==5 && j==2)||(i==2 && j==3)||(i==3 && j==3)||(i==4 && j==3)||(i==5 && j==3)||(i==6 && j==3))
        document.writeln("*")
    else{
        document.writeln("&nbsp;&nbsp")
    }
    }
    document.writeln("</br>")
}
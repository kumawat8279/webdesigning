// for(i=1; i<=6; i++){
//     for(j=1; j<=6; j++){
//         document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// i=1
// while(i<=5){
//     document.writeln("*")
//     i++
//     document.writeln("</br>")
// }

// i=1
// while(i<=5){
//     j=1
//     while(j<=5){
//         document.writeln("*")
//         j++
//     }
//     document.writeln("</br>")
//     i++
// }
// j=1
// do{
//     i=1
//     do{
//         document.writeln("*")
//         i--
//     }while(i<=5)
//     document.writeln("</br>")
//     j++
// }while(j<=5)

for(i=1; i<=6; i++){
    for(j=1; j<=i; j++){
        document.writeln("*")
    }
    document.writeln("</br>")

}
// for(i=1; i<=6; i++){
//     for(j=4; j>=i; j--){
//         document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// i=1
// do{
//     j=1
//     do{
//         document.writeln("*")
//         j++
//     }while(j<=5)

//  document.writeln("</br>")
//     i++
    
// }while(1<=6)
// 
// for(i=1; i<=6; i--){
//     for(j=1; j<=i; j++){
//         document.write("*")
//     }
//     document.write("</br>")
// }

// for(i=5; i>=1; i++){
//     for(j=1; j<=i; j++){
//         document.write("&nbsp; &nbsp")

//     }
//     for(k=1; k<=5; k++){
//         document.write("*")
//     }
//     document.write("</br>")
// }

// for(i=1; i<=8; i++){
//     for(j=8; j>i; j--){
//     document.writeln("&nbsp; &nbsp")
//     }
//     for(k=1; k<=15; k++){
//     document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// for(i=1; i<=5; i++){
//     for(j=1; j<=i; j++){
//     document.writeln("&nbsp;&nbsp;")
//     }
//     for(k=1; k<=9; k++){
//     document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// for(i=1; i<=9; i++){
//     for(j=9; j>i; j--){
//     document.writeln("&nbsp;&nbsp;")
//     }
//     for(k=1; k<=i; k++){
//     document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// for(i=5; i>=1; i--){
//     for(j=9; j>i; j--){
//     document.writeln("&nbsp;&nbsp;")
//     }
//     for(k=1; k<=i; k++){
//     document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// 8 question

// for(i=1; i<=7; i++){
//     for(j=8; j>i; j--){
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(k=1; k<=9; k++){
//         document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// 9 question

// for(i=1; i<=7; i++){
//     for(j=1; j<=i; j++){
//         document.writeln("&nbsp;&nbsp")
//     }
//     for(k=1; k<=9; k++){
//         document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// 10 question

// for(i=1; i<=8; i++){
//     for(j=1; j<=i; j++){
//         document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// for(i=1; i<=8; i++){
//     for(j=0; j>=i; j--){
//         document.writeln("&nbsp; &nbsp")
//     }
//     for(k=1; k<=i; k++){
//         document.writeln("*")
//     }
//     document.writeln("</br>")
// }

// 1. 
// for(i=1; i<=10; i++){
//     for(j=1; j<=10; j++){
//         if(i==1|| i==10||j==1||j==10){
//         document.writeln("*")
//     }
//     else{
//         document.writeln("&nbsp;&nbsp")
//     }
// }

//     document.writeln("</br>")
// }

// 2.
for(i=1; i<=8; i++){
    for(j=1; j<=i; j++){
        if(i==8||j==1||i==j)
            document.writeln("*")
         else{
        document.writeln("&nbsp;&nbsp")
    }
    }
   
    document.writeln("</br>")
}


for(i=9; i>=1; i--){
    for(j=1; j<=i; j++){
        if(i==9||j==1||j==i)
            document.writeln("*")
        else{
            document.writeln("&nbsp;&nbsp")
        }
    }
    document.writeln("</br>")
}

for(i=1; i<=10; i++){
    for(j=1; j<=i; j++){
        document.writeln("&nbsp;&nbsp")
    }
    for(k=1; k<=10; k++){
        if(i==1||i==10||k==1||k==10)
        document.writeln("*")
    else{
        document.writeln("&nbsp;&nbsp")
    }
    }
    document.writeln("</br>")
}

for(i=1; i<=8;i++){
for(j=8; j>=i; j--){
    document.writeln("&nbsp;&nbsp")
}
for(k=1; k<=9; k++){
    
    if(i==1||i==8||k==1||k==9)
        document.writeln("*")
    else{
        document.writeln("&nbsp;&nbsp")
    }

}
    
    document.writeln("</br>")
}



for(i=1; i<=10; i++){
    for(j=10; j>i; j--){
        document.writeln("&nbsp;&nbsp")
    }
    for(k=1; k<=2*i-1; k++){
        if(i==1||i==10||k==1||k==((i*2)-1))
        document.writeln("*")
    else{
        document.writeln("&nbsp;&nbsp")
    }
    }
    document.writeln("</br>")
}

 for(i=10; i>=1; i--){
    for(j=10; j>i; j--){
        document.writeln("&nbsp;&nbsp")
    }
    for(k=1; k<=2*i-1; k++){
        if(i==10||i==1||k==1||k==2*i-1)
        document.writeln("*")
    else{
        document.writeln("&nbsp;&nbsp")
    }
        
    }
    document.writeln("</br>")
 }


// A. 

for(i=1; i<=8; i++){
    for(j=1; j<=i; j++){
        
    }
    for(k=1; k<=8; k++){
        if(i==1||i==5||k==1||k==8)
    document.writeln("*")
else{
    document.writeln("&nbsp;&nbsp")
}
    }
    document.writeln("</br>")
    
}

for(i=1; i<=9; i++){
    for(j=1; j<=9; j++){
        if(i==1||i==5||i==9||j==1||j==9)
        document.writeln("*")
    else{
        document.writeln("&nbsp;&nbsp")
    }
    }
    document.writeln("</br>")
}



// c.
for(i=1; i<=8; i++){
    for(j=1; j<=8; j++){
        if(i==1||i==8||j==1)
        document.writeln("*")
    
    }
    
    document.writeln("</br>")
}

// D
for(i=1; i<=10; i++){
    for(j=1; j<=10; j++){
        if(i==1|| i==10||j==1||j==10){
        document.writeln("*")
    }
    else{
        document.writeln("&nbsp;&nbsp")
    }
}

    document.writeln("</br>")
}

// E
for(i=1; i<=9; i++){
    for(j=1; j<=9; j++){
        if(i==1||i==5||i==9||j==1)
        document.writeln("*")
    else{
        document.writeln("&nbsp;&nbsp")
    }
    }
    document.writeln("</br>")
}

// F
for(i=1; i<=8; i++){
    for(j=1; j<=8; j++){
        if(i==1||i==4||j==1)
        document.writeln("*")
        else{
            document.writeln("&nbsp;&nbsp")
        }
    }
    document.writeln("</br>")
}

// G.
 for(i=1; i<=8; i++){
    for(j=1; j<=8; j++){
        if((i==1||j==1) || (i==8 && j==2)||(i==8 && j==3)||(i==8 && j==4)||(i==8 && j==5)||(i==5 && j==5)||(i==6 && j==5)||(i==7 && j==5)||(i==5 && j==6)||(i==5 && j==7)||(i==5 && j==8)||(i==6 && j==8)||(i==7 && j==8)||(i==8 && j==8))
      document.writeln("*")  
    else{
        document.writeln("&nbsp;&nbsp")
    }    
    }
    document.writeln("</br>")
 }




// H
for(i=1; i<=8; i++){
    for(j=1; j<=8; j++){
        if(i==5||j==1||j==8)
        document.writeln("*")
    else{
        document.writeln("&nbsp;&nbsp")
    }
    }
    document.writeln("</br>")
}
//  do while
// i=1
// do{
//     j=1
//     do{
//         if(i==5||j==1||j==8)
//         document.writeln("*")
//     else{
//         document.writeln("&nbsp;&nbsp")
//     }
//         j++
//     }while(j<=8)
//     document.writeln("</br>")
//     i++
// }while(i<=8)


// I.
i=1
while(i<=8){
    j=1
    while(j<=8){
        if(i==1||i==8||j==5)
        document.writeln("*")
    else{
        document.writeln("&nbsp;&nbsp")

    }
        j++
    }
    document.writeln("</br>")
    i++
}

// J.
for(i=1; i<=8; i++){
    for(j=1; j<=8; j++){
        if(i==1||(i==2 && j==5)||(i==3 && j==5) ||(i==4 && j==5)||(i==5 && j==5)||(i==6 && j==5)||(i==7 && j==5)||(i==8 && j==5)||(i==8 && j==4)||(i==8 && j==3||(i==8 && j==2)||(i==6 && j==2))||(i==7 && j==2)  )
        document.writeln("*")
    else{
        document.writeln("&nbsp;&nbsp")
    }
    }
    document.writeln("</br>")
}


// k.
for(i=1; i<=8; i++){
    for(j=1; j<=8; j++){
        if(j==3||(i==4 && j==5)||(i==3 && j==6)||(i==2 && j==7)||(i==5 && j==6)||(i==6 && j==7)||(i==7 && j==8))
        document.writeln("*")
    else{
        document.writeln("&nbsp;&nbsp")
    }
    }
    document.writeln("</br>")
}

// L.
for(i=1; i<=8; i++){
    for(j=1; j<=8; j++){
        if(i==8||j==1)
        document.writeln("*")
    else(
        document.writeln("&nbsp;&nbsp")
    )
    }
    document.writeln("</br>" )
}

// M.
for(i=1; i<=8; i++){
    for(j=1; j<=8; j++){
        if((j==1||j==8)||(i==2 && j==2)||(i==3 && j==3)||(i==4 && j==4)||(i==2 && j==7)||(i==3 && j==6)||(i==4 && j==5))
        document.writeln("*")
    else{
        document.writeln("&nbsp;&nbsp")
    }
    }
    document.writeln("</br>")
}

// N.
for(i=1; i<=8; i++){
    for(j=1; j<=8; j++){
        if((j==1||j==8)||(i==2&&j==2)||(i==3&&j==3)||(i==4&&j==4)||(i==5&&j==5)||(i==6&&j==6)||(i==7&&j==7))
        document.writeln("*")
    else{
        document.writeln("&nbsp;&nbsp")
    }
    }
    document.writeln("</br>")
}

// P.
for(i=1; i<=8; i++){
    for(j=1; j<=8; j++){
        if((j==1)||(i==1&&j==2)||(i==1&&j==3)||(i==1&&j==4)||(i==1&&j==5)||(i==1&&j==6)||(i==1&&j==7)||(i==1&&j==8)||(i==2&&j==8)||(i==3&&j==8)||(i==4&&j==8)||(i==4&&j==2)||(i==4&&j==3)||(i==4&&j==4)||(i==4&&j==5)||(i==4&&j==6)||(i==4&&j==7))
        document.writeln("*")
    else{
        document.writeln("&nbsp;&nbsp")
    }
    }
    document.writeln("</br>")
}

// q.
for(i=1; i<=8; i++){
for(j=1; j<=8; j++){
    if((j==5)||(i==1&&j==1)||(i==1&&j==2)||(i==1&&j==3)||(i==1&&j==4)||(i==2&&j==1)||(i==3&&j==1)||(i==4&&j==1)||(i==4&&j==2)||(i==4&&j==3)||(i==4&&j==4)||(i==4&&j==5)||(i==7&&j==8)||(i==8&&j==6)||(i==7&&j==8))
    document.writeln("*")
else{
    document.writeln("&nbsp;&nbsp")
}
}
document.writeln("</br>")
}

// R.
for(i=1; i<=8; i++){
for(j=1; j<=8; j++){
    if((j==1)||(i==1&&j==2)||(i==1&&j==3)||(i==1&&j==4)||(i==1&&j==5)||(i==2&&j==5)||(i==3&&j==5)||(i==4&&j==5)||(i==5&&j==2)||(i==5&&j==3)||(i==5&&j==4)||(i==5&&j==5)||(i==6&&j==2)||(i==7&&j==3)||(i==8&&j==4))
    document.writeln("*")
else{
    document.writeln("&nbsp;&nbsp")
}
}
document.writeln("</br>")
}
// S.

for(i=1; i<=7; i++){
    for(j=1; j<=8; j++){
        if((i==1||i==4||i==7)||(i==2&&j==1)||(i==3&&j==1)||(i==5&&j==8)||(i==6&&j==8))
        document.writeln("*")
    else{document.writeln("&nbsp;&nbsp")

    }
    }
    document.writeln("</br>")
}

// T.

// U.

// V.

// W.

// X.

// Y.

// Z.
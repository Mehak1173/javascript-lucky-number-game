const Gamername = prompt ("enter your name:");
const LuckyNumber = [3,9,7,1,11,5]
const playnum= Math.floor(Math.random()*10);
 
console.log("Player Name :", Gamername.toUpperCase());
console.log("Your Lucky Number is:", playnum);

if (playnum === LuckyNumber[0]){
   console.log("You win a MACBOOK")
}

else if (playnum === LuckyNumber[1]){
   console.log("You win 100 coins")
}

else if (playnum === LuckyNumber[2]){
   console.log("You win 1000 rupees cash")
}

else if (playnum === LuckyNumber[3]){
   console.log("You win an i-phone 17")
}

else if (playnum === LuckyNumber[4]){
   console.log("You win 5000 coins")
}

else if (playnum === LuckyNumber[5]){
   console.log("You win 1lakh cash prize")
}
else {
    console.log("Better luck next time!");
}

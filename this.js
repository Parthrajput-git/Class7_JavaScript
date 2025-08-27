//this keyword
//Case 01
console.log(this)

// Case 02
let obj={
    fname : "Raghav",
    sname: "mahi",
    data : function(){
     console.log(this);
    }
}
obj.data();

// third case
let obj1={
    id :34,
    fname :()=>{
     console.log(this);
    }
}
obj1.fname();

// fourth case
let obj3={
    id :34,
    fun : function(){
        sname=()=>{
     console.log(this);
    }
   sname();
}
}
obj3.fun();

// five case
let obj4={
    id: 234,
    fun :function(){
        function game(){
         console.log(this);
        }
        game();
    }

}
obj4.fun();






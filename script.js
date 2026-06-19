function sumOfNumber(){
    let n = Number(document.getElementById("input").value);
    let sum = 0;

    for(let i=1;i<=n;i++){
        sum += i;
    }

    document.getElementById("result").innerHTML = "The sum up to this number is " + sum;
}
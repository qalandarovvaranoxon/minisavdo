function plus(){
    let cnt = Number(document.getElementById("quantity").innerHTML);
    cnt++;
    document.getElementById("quantity").innerHTML = cnt;
}

function minus(){
    let cnt = Number(document.getElementById("quantity").innerHTML);
    if(cnt>0){
    cnt--;
    document.getElementById("quantity").innerHTML = cnt;
    }
}

function addToCart(){
    let qty = Number(document.getElementById("quantity").innerHTML);
    let price = Number(document.getElementById("price").innerHTML);
    let summ = qty*price;
    document.getElementById("summ").innerHTML = summ;
}


function cancel(){
    document.getElementById("quantity").innerHTML = 0;
    document.getElementById("summ").innerHTML = 0;
    document.getElementById("cartTotal").innerHTML = 0;
}


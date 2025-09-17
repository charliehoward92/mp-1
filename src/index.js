

function addition(){
    let first=document.getElementById("first-number").value;
    let second=document.getElementById("second-number").value;
    let result= Number(first) + Number(second);
    if(result<0){
        document.getElementById("output").style.color="red";
        document.getElementById("output").innerHTML=String(result);
    }
    else if(result>0){
        document.getElementById("output").style.color="black";
    }
    else{
        document.getElementById("output").innerHTMl=String(result);
    }

    document.getElementById("output").innerHTML=String(result);
}

function subtraction(){
    let first=document.getElementById("first-number").value;
    let second=document.getElementById("second-number").value;
    let result=Number(first) - Number(second);
    if(result<0){
        document.getElementById("output").style.color="red";
        document.getElementById("output").innerHTML=String(result);
    }
    else if(result>0){
        document.getElementById("output").style.color="black";
    }
    else{
        document.getElementById("output").innerHTMl=String(result);
    }

    document.getElementById("output").innerHTML=String(result);
}

function multiplication(){
    let first=document.getElementById("first-number").value;
    let second=document.getElementById("second-number").value;
    let result=Number(first) * Number(second);
    if(result<0){
        document.getElementById("output").style.color="red";
        document.getElementById("output").innerHTML=String(result);
    }
    else if(result>0){
        document.getElementById("output").style.color="black";
    }
    else{
        document.getElementById("output").innerHTMl=String(result);
    }

    document.getElementById("output").innerHTML=String(result);
}

function division(){
    let first=document.getElementById("first-number").value;
    let second=document.getElementById("second-number").value;
    let result=Number(first) / Number(second);
    if(result<0){
        document.getElementById("output").style.color="red";
        document.getElementById("output").innerHTML=String(result);
    }
    else if(result>0){
        document.getElementById("output").style.color="black";
    }
    else{
        document.getElementById("output").innerHTMl=String(result);
    }

    document.getElementById("output").innerHTML=String(result);
}

function power(){
    let first=document.getElementById("first-number").value;
    let second=document.getElementById("second-number").value;

    let result =1;
    for(let i=0; i<second; i=i+1){
        result=first*result;
    }
    if(result<0){
        document.getElementById("output").style.color="red";
        document.getElementById("output").innerHTML=String(result);
    }
    else if(result>0){
        document.getElementById("output").style.color="black";
    }
    else{
        document.getElementById("output").innerHTMl=String(result);
    }

    document.getElementById("output").innerHTML=String(result);
}

function doClear(){
    document.getElementById("output").innerHTML="";
    document.getElementById("first-number").value="";
    document.getElementById("second-number").value="";
}
document.getElementById("contactForm").addEventListener("submit", function(e){

e.preventDefault();

document.getElementById("nameError").innerHTML="";
document.getElementById("emailError").innerHTML="";
document.getElementById("subjectError").innerHTML="";
document.getElementById("messageError").innerHTML="";

let name=document.getElementById("name").value.trim();

let email=document.getElementById("email").value.trim();

let subject=document.getElementById("subject").value.trim();

let message=document.getElementById("message").value.trim();

let valid=true;

// Name

if(name==""){
document.getElementById("nameError").innerHTML="Name cannot be empty";
valid=false;
}

// Email

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!email.match(emailPattern)){
document.getElementById("emailError").innerHTML="Enter valid email";
valid=false;
}

// Subject

if(subject.length<5){
document.getElementById("subjectError").innerHTML="Minimum 5 characters";
valid=false;
}

// Message

if(message.length<20){
document.getElementById("messageError").innerHTML="Minimum 20 characters";
valid=false;
}

// Success

if(valid){

alert("Message Sent Successfully");

document.getElementById("contactForm").reset();

}

});
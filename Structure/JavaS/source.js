const contactfrm=document.getElementById('contactfrm');
let btn=document.getElementById("btn");
btn.addEventListener("click",validation);
//contactfrm.addEventListener('submit',(e) => {
  //  e.preventDefault();
//})

const fnamePattern=/^[a-zA-Z\s]{3,15}$/;
const lnamePattern=/^[a-zA-Z\s]{3,9}$/;
const emailPattern=/^[a-zA-Z0-9._+-]+[a-zA-Z0.9._+-]+@[a-zA-Z]{3,}$/;
const messagePattern=/^a-zA-Z\s{2,}$/;


function validation(e){
    let fname=document.getElementById('fname').value;
    let lname=document.getElementById('lname').value;
    let email=document.getElementById('email').value;
    let message=document.getElementById('message').value;

    
    let valid=true;
   //first iff will check if the string is empty
    if ((fname==='')){
        document.getElementById('fname-error').innerHTML="Please enter your first name";
        document.getElementById('fname-error').style.color="red";
        valid=false;
    } else if (!fnamePattern.test(fname)) //if 
    {
        document.getElementById('ErrorName').innerHTML="Please use a name from 3 to 15 letters";
        document.getElementById('ErrorName').style.color='red';
        valid=false;

    }

    if ((lname===''))
    {
        document.getElementById('lname-error').innerHTML="Please enter your last name";
        document.getElementById('lname-error').style.color="red";
       valid=false;
   } else if (!lnamePattern.test(lname))
   {
        document.getElementById('ErrorLastName').innerHTML="Please use last name that has 3 to 9 letters";
        document.getElementById('ErrorLastName').style.color='red';
        valid=false;
   }



   if ((email===''))
{
        document.getElementById('email-error').innerHTML="Please enter your email";
        document.getElementById('email-error').style.color="red";
        valid=false;
    } else if (!emailPattern.test(email))
    {
        document.getElementById('ErrorEmail').innerHTML="Please use a email that matches the requirements";
        document.getElementById('ErrorEmail').style.color='red';
        valid=false;
    
}
   if ((message===''))
{
        document.getElementById('message-error').innerHTML="Please enter your message";
        document.getElementById('message-error').style.color="red";
         valid=false;
    } else if (!messagePattern.test(message))
   {
        document.getElementById('ErrorMessage').innerHTML="Please dont leave it empty";
        document.getElementById('ErrorMessage').style.color='red';
        valid=false;
    }
 valid=true;{
   alert('Form submitted sucessfully!')

 }
} 

//below will be the clock function
function time(){
    const today= new Date();
    let hours=today.getHours();
    let minutes=today.getMinutes();
    let seconds=today.getSeconds();

    minutes=check(minutes);
    seconds=check(seconds);

    document.getElementById('clock').innerHTML= hours + ':' + minutes +':' + seconds;

    setTimeout(time,1000)
}
function check(a){
    if (a<10){a +'0'+a}
    return a;
}


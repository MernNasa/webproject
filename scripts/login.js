
const loginform=document.getElementById("login")
const email=document.getElementById("email")
const password=document.getElementById("password")
const rememberbox=document.getElementById("rememberbox")


//! fetch the details from db to compare 

const dbDetails=JSON.parse(localStorage.getItem("user"))
console.log(dbDetails)




loginform.addEventListener("submit",(e)=>{
        e.preventDefault()
       if(dbDetails.email !== email.value){
            Swal.fire({
                title: 'Email ID is not Register',
                text: 'Do you want to continue',
                icon: 'error',
                confirmButtonText: 'Cool'
            })
       }
       if(dbDetails.password!==password.value){
        Swal.fire({
                title: 'Invalid Password',
                text: 'We can not continue',
                icon: 'error',
                confirmButtonText: 'Cool'
            })
       }

       Swal.fire({
            title: "Login Successfully!.we are navigating to Dashbord",
            icon: "success",
            draggable: true
        });

        const token="hygt76buybgfbyu7itv6"
        localStorage.setItem("jwt_token",JSON.stringify(token))

        setTimeout(()=>{
            window.location.href="./dashboard.html"
        },3000)
})
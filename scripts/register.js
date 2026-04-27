

const register=document.getElementById("register")
const username=document.getElementById("username")
const imgUrl=document.getElementById("imgUrl")
const preview=document.getElementById("preview")
const email=document.getElementById("email")
const password=document.getElementById("password")
const mobile=document.getElementById("mobile")

register.addEventListener("submit",(e)=>{
    e.preventDefault()
    // register logic
    const userData={
        username:username.value ,
        imgurl:imgUrl.value ,
        email:email.value ,
        password:password.value ,
        mobile:mobile.value
    }

    const dbData=JSON.stringify(userData)

    localStorage.setItem("user",dbData)
Swal.fire({
  title: "Register Done Successfully navigating to login page",
  icon: "success",
  draggable: true
});

setTimeout(()=>{
    window.location.href="login.html"
},3000)
})

// preview logic

imgUrl.addEventListener("input",()=>{
   preview.src=imgUrl.value
})
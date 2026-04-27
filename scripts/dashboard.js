

const token=JSON.parse(localStorage.getItem("jwt_token"))

if(token===null){
    window.location.href="login.html"
}



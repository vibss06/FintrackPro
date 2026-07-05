const userName = document.querySelector('#userName')
const password = document.querySelector('#pass')
const loginBtn = document.querySelector('.loginBtn')

loginBtn.addEventListener('click', (e) => {
    e.preventDefault()

    const inp1 = userName.value
    const inp2 = password.value

    if (inp1.trim() == "" || inp2.trim() == "") {
        alert("Fill all Details")
        return
    }

    const users = JSON.parse(localStorage.getItem("users")) || []

    const result = users.find((user) => {
        return (
            user.username === inp1 &&
            user.password === inp2
        )
    })
        if (result) {
         alert("Login Successful")
      window.location.href = "dashboard.html"
     } else {
        alert("Invalid Username or Password")
        }
    })
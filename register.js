const loginBtn = document.querySelector('.registerBtn')
const userName = document.querySelector('#userName')
const password = document.querySelector('#pass')
const confirmPass = document.querySelector('#confirm-pass')

loginBtn.addEventListener('click', (e) => {
    e.preventDefault()

    const inp1 = userName.value
    const inp2 = password.value
    const inp3 = confirmPass.value

    if (inp1.trim() == "" || inp2.trim() == "" || inp3.trim() == "") {
        alert('Fill all Details')
        return;
    }

    if (inp2 !== inp3) {
        alert('Password does not match')
        return;
 }
    let users = JSON.parse(localStorage.getItem('users')) || []

    const alreadyExists = users.find((user) => {
        return user.username === inp1
    })
    if (alreadyExists) {
        alert("Username already exists")
        return;
    }
    const user = {
        username: inp1,
        password: inp2
 }

    users.push(user)
    localStorage.setItem("users", JSON.stringify(users))

    alert('Registered Successfully')

    userName.value = ""
    password.value = ""
    confirmPass.value = ""
})
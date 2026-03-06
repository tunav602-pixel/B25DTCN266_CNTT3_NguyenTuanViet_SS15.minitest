const users = [
    {email: "nva@gmail.com", password: "123456", rePassword: "123456"},

];

//in ra màn hình
const render = () => {
    let check = document.getElementsByTagName("body")[0];
    check.innerHTML = "";

    users.forEach((element) =>{
        let newInformation = document.createElement("p");
        newInformation.innerHTML = `email: ${element.email} - password: ${element.password}`

        check.appendChild(newInformation);
    });
};

//Tạo thêm người dùng nhập
const addInformation = () => {
    let inputEmail = document.getElementById("email");
    const newEmail = inputEmail.value;

    let inputPassword = document.getElementById("email");
    const newPassord = inputPassword.value;

    let inputRePassword = document.getElementById("password-2");
    const newRePassword = inputRePassword.value;

    let newInfor = {
        email: newEmail,
        password: newPassord,
        rePassword: newRePassword,
    };

    users.push(newInfor);
    render();
}

document.querySelector(".btn").addEventListener("click", function(e){
    if(e.target){
        e.preventDefault();
        addInformation();
        render();
    }

});
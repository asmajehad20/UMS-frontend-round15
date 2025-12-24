// const inputs = document.querySelectorAll(".createUser .form-control");
const inputs = document.forms['AddUserForm'];
const createUserForm = document.querySelector(".createUser");

createUserForm.addEventListener("submit", async(e)=>{
    e.preventDefault();
    const formData = new FormData(inputs);

    formData.forEach((value)=>{
        console.log(value);
    })

    var user = {
        name:inputs[0].value,
        email:inputs[1].value,
        age:inputs[2].value
    }

    const response = await axios.post(`https://ums12.runasp.net/api/users`, formData);
    console.log(response);
})
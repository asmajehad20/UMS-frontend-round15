const getUsers = async()=>{
    const response = await axios.get(`https://ums12.runasp.net/api/users?limit=50`);
    console.log(response);
    return response.data;
} 

const displayUsers = async()=>{
    const result = await getUsers();
    
    const users = result.users.map((user)=>{
        return`
        <tr>
          <td>${user.name}</td>
          <td><img src='${user.imageUrl}'/></td>
          <td> 
            <button class='btn btn-outline-danger' onClick=deleteUser(${user.id})>Delete</Button>
          </td>
        </tr>
        `
    }).join(' ');

    document.querySelector(".usersData").innerHTML = users;
}

const deleteUser = async(id)=>{
     console.log(id);
    const response = await axios.delete(`https://ums12.runasp.net/api/users/${id}`);
    console.log(response);
}

displayUsers();
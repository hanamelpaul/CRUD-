let user = []

if(sessionStorage.getItem("user")){
    user.join.parse(sessionStorage.getItem(user))
    displayuserform()
}

userform.addEventListener("submit",(event)=>{
    event.preventDefault()

    const usernameinput = username.value
    const phonenumber = phone.value
    const emailinput = email.value
    
    if(usernameinput && phonenumber && emailinput){
        if(editstatus =""){
             user.push({username:usernameinput,phone:phonenumber,email:emailinput})
        console.log(user);

         if(editindex){
            editindex[index]=({username:usernameinput,phone:phonenumber,email:emailinput})

        }else{
        alert("Please fill the form!!")
    }
        }
    }
    displayuserform()
})

function displayuserform(){
        table.innerHTML = ""
        user = ((item,index)=>{
        console.log(user);
            
        // username.value = item.username
        // phone.value = item.phone
        // email.value = item.email
        // editindex.value =index

        table.innerHTML += `
         <tr>
                            <td>${index+1}</td>
                            <td>${item.username}</td>
                            <td>${item.phone}</td>
                            <td>${item.email}</td>
                            <td>
                                <div >
                                    <button 'editform=(${index})' class="btn btn-warning">Edit</button>
                                    <button 'deleteform=(${index})'class="btn btn-danger mx-4">Delete</button>
                                </div>
                            </td>
                        </tr>

        `
    })
}

function editform(edit){
    user =edit.forEach()
    username.value = user.username
    phone.value = user.phone
    email.value = user.email
    editstatus.value = index
    displayuserform()
}

function deleteform(del){
    if(confirm("ARE YOU SURE TO DELETE?!")){
        splice(del,1)
    }
    sessionStorage.setItem("user")
    JSON.stringify((user))

}

function search(){

}
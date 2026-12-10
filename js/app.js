let count = localStorage.length;
function addOnAction(){
    count = localStorage.length;
    let idValue = document.getElementById("txtId").value;
    let nameValue = document.getElementById("txtName").value;
    let ageValue = document.getElementById("txtAge").value;
    let addressValue = document.getElementById("txtAddress").value;

    localStorage.setItem(++count,JSON.stringify(
        {   
            id : idValue, 
            name : nameValue, 
            age : ageValue, 
            address : addressValue
        }
    ));

    document.getElementById("txtId").value = "";
    document.getElementById("txtName").value = "";
    document.getElementById("txtAge").value = "";
    document.getElementById("txtAddress").value = "";
}

function clearStorageOnAction(){
    c = 0;
    localStorage.clear();
    Swal.fire({
        title: 'Storage Cleared',
        theme:"dark",
        text: 'Clearing Sucessfull',
        icon: 'success',
        confirmButtonText: 'Cool',
    })
    let count = localStorage.length;
    document.getElementById("tblCustomer").style = "display:none;"
}

function loadTableOnAction(){
    Swal.fire({
        title: 'Loadig table',
        theme:"dark",
        timer : (Math.random()*100)*(localStorage.length+1),
        timerProgressBar : true,
        didOpen:() => {
            Swal.showLoading();
        }
    }).then(()=>{
        if(count!=0){
            printTableHeader();
            for(let i = 1; i <= count; i++){
                printTableData(JSON.parse(localStorage.getItem(i)))
            }
        }
    })
}

function printTableData(customerObj){
    document.getElementById("tblCustomer").innerHTML += 
    `
        <tr>
            <td>${customerObj.id}</td>
            <td>${customerObj.name}</td>
            <td>${customerObj.age}</td>
            <td>${customerObj.address}</td>
        </tr>
    ` 
    document.getElementById("tblCustomer").style = "display:revert;"
    
}

function printTableHeader(){
    document.getElementById("tblCustomer").innerHTML = "";
    document.getElementById("tblCustomer").innerHTML =
    `
        <tr class="theme-primary">
            <th><center>Id</center></th>
            <th><center>Name</center></th>
            <th><center>Age</center></th>
            <th><center>Address</center></th>
        </tr> 
    `
}

function searchOnAction(shouldReturn){
    let id = document.getElementById("txtId").value;
    for (let i = 1; i <= localStorage.length; i++) {
        let customer = JSON.parse(localStorage.getItem(i))
        if(customer.id == id){
            if(shouldReturn){
                return i;
            }else{
                printTableHeader();
                printTableData(customer);
                return;
            }
        }
    }
    Swal.fire({
        title:"Customer Not Available",
        theme:"dark",
        text:`Invalid Customer Id (${id})`,
        icon:"error",
        cancelButtonText : "OK!"
    })
    return -1;
}

function deleteOnAction(){
    let isConfirmed = false;
    let customerIndex =  searchOnAction(true);
    if(customerIndex == -1){
        return;
    }
    Swal.fire({
        icon:"warning",
        title:"ARE YOU SURE YOU WANT TO DELETE THIS CUSTOMER",
        theme:"dark",
        confirmButtonText:"Yes",
        confirmButtonColor: "#038203",
        denyButtonText:"No",
        showDenyButton:true,
        showConfirmButton:true,
        reverseButtons:false,
        preConfirm:async()=>{
            if(!isConfirmed){
                deleteCustomer(customerIndex);
                isConfirmed = true;
                Swal.update({
                    icon : "success",
                    title:"Customer Deleted",
                    confirmButtonText : "Cool",
                    showDenyButton:false
                })
                return false;
            }
        }
    })
}

function deleteCustomer(customerIndex){
    for (let i = customerIndex; i < count; i++) {
        localStorage.setItem(i,localStorage.getItem(i+1));
    }
    localStorage.removeItem(count--);
    document.getElementById("tblCustomer").style = "display:none;"
}

let shouldUpdate = false;
let index;
let controller = new AbortController();
function updateOnAction(){
    if (!shouldUpdate){
        index = searchOnAction(true);
        if(index == -1){
            return;
        }
        let customerObj = JSON.parse(localStorage.getItem(index));

        printTableHeader();
        printTableData(customerObj);

        let txtId = document.getElementById("txtId");
        let txtName = document.getElementById("txtName");
        let txtAge = document.getElementById("txtAge");
        let txtAddress = document.getElementById("txtAddress");

        txtId.value = customerObj.id;
        txtName.value = customerObj.name;
        txtAge.value = customerObj.age;
        txtAddress.value = customerObj.address;

        document.getElementById("formDiv").addEventListener("input",()=>{
            if(txtId.value == customerObj.id && txtName.value == customerObj.name && txtAge.value == customerObj.age && txtAddress.value == customerObj.address){
                document.getElementById("btnUpdate").style= "";
                shouldUpdate = false;
            }else{
                document.getElementById("btnUpdate").innerText = "UPDATE";
                document.getElementById("btnUpdate").style.backgroundColor = "#00ff00";
                document.getElementById("btnUpdate").style.color = "#292b299e";
                shouldUpdate = true;
            }
        },{signal:controller.signal})

       
    }else{
        let isConfirmed = false;
        Swal.fire({
            icon:"warning",
            title:"ARE YOU SURE YOU WANT TO UPDATE THIS CUSTOMER",
            theme:"dark",
            confirmButtonText:"Yes",
            confirmButtonColor: "#038203",
            denyButtonText:"No",
            showDenyButton:true,
            showConfirmButton:true,
            reverseButtons:false,
            preConfirm:async()=>{
                if(!isConfirmed){ 
                    localStorage.setItem(
                        index,
                        JSON.stringify({
                            id : document.getElementById("txtId").value,
                            name: document.getElementById("txtName").value,
                            age: document.getElementById("txtAge").value,
                            address: document.getElementById("txtAddress").value
                        })
                    )  
                    isConfirmed = true;
                    Swal.update({
                        icon : "success",
                        title:"Customer Updated",
                        confirmButtonText : "Cool",
                        showDenyButton:false
                    })
                    return false;
                }
            }
        }).then(() => {
            document.getElementById("txtId").value = "";
            document.getElementById("txtName").value = "";
            document.getElementById("txtAge").value = "";
            document.getElementById("txtAddress").value = "";
            document.getElementById("btnUpdate").style= "";
            document.getElementById("tblCustomer").style = "display:none;"
            shouldUpdate = false;
            controller.abort();
            controller = new AbortController();
         })
    }
}


let title=document.getElementById("name");
let price=document.getElementById("price");
let incentive=document.getElementById("incentive");
let tex=document.getElementById("tex");
let discount=document.getElementById("discount");
let total=document.getElementById("total");
let count=document.getElementById("count");
let select_dender=document.getElementById("select_dender");
let creat=document.querySelector(".creat")
let select_search=document.getElementById("select_search");
let search=document.getElementById("search");
let btn_search=document.querySelector(".search");
let delete_all=document.querySelector(".delete_all");
// let update=document.querySelector(".update");
let btn_delete=document.querySelector(".delete");

let mood="create";
let x;

function get_total(){
    if(price.value !== ""){
        let result = +price.value + +incentive.value - (+discount.value);
        let tex_result = result*(+tex.value/100);
        result -= tex_result;
        total.innerHTML=Math.round(result);
        total.style.backgroundColor="#040";
    }
    else{
        total.innerHTML="";
        total.style.backgroundColor="rgb(185, 6, 6)";
    }
}


let data;
if(localStorage.item != null){
    data=JSON.parse(localStorage.item);
}else{
    data = [];
}

creat.onclick=function(){
    let data_info={
            title:title.value.toLowerCase(),
            price:price.value,
            incentive:incentive.value,
            tex:tex.value,
            discount:discount.value,
            total:total.innerHTML,
            count:count.value,
            select_dender:select_dender.value
    }
    
    if(mood==="create"){

if((data_info.title && data_info.price)!=="" && data_info.count<=10 && data_info.tex<=100){
        
        if(data_info.count>1){
        for(let i=0 ; i<data_info.count ; i++){
            data.push(data_info);
        }
    }else{
        data.push(data_info);
            }
        }
    }else{
        data[x]=data_info;
        creat.innerHTML="Create";
        count.classList.remove("hidden");
        mood="create";
    }
    
    localStorage.setItem("item" , JSON.stringify(data));
    clear();
    show_data();
}

function clear(){
    title.value="";
    price.value="";
    incentive.value="";
    tex.value="";
    discount.value="";
    total.innerHTML="";
    count.value="";
}

let tbody=document.getElementById("tbody");

function show_data() {
    get_total();
    let table = "";
    for (let i = 0; i < data.length; i++) {
        table += `<tr>
            <td data-label="Id">${i + 1}</td>
            <td data-label="Name">${data[i].title}</td>
            <td data-label="Price">${data[i].price}</td>
            <td data-label="Incentive">${data[i].incentive}</td>
            <td data-label="Tex">${data[i].tex}%</td>
            <td data-label="Discount">${data[i].discount}</td>
            <td data-label="Total">${data[i].total}</td>
            <td data-label="Gender">${data[i].select_dender}</td>
            <td><button onclick="Update(${i})" class="update">Update</button></td>
            <td><button onclick="Delete(${i})" class="delete">Delete</button></td>
        </tr>`;
    }
    tbody.innerHTML = table;

    if (data.length > 1) {
        delete_all.classList.remove("hidden");
        delete_all.innerHTML = `Delete All (${data.length})`;
    } else {
        delete_all.classList.add("hidden");
    }
}


show_data();

function Delete(i){
    data.splice(i,1);
    localStorage.item=JSON.stringify(data);
    show_data();
}

delete_all.onclick=function(){
    let msg=confirm("Are you sure to delete all items?");
    if(msg===true){
    localStorage.clear();
    data.splice(0);
    show_data();
    }
    else{
        return false;
    }
}


function Update(i){
        title.value=data[i].title;
        price.value=data[i].price;
        incentive.value=data[i].incentive;
        tex.value=data[i].tex;
        discount.value=data[i].discount;
        select_dender.value=data[i].select_dender;
        get_total();
        creat.innerHTML="Update";
        count.classList.add("hidden");
        mood="update";
        x=i;
        scroll({
            top:0,
            behavior:"smooth"
                })
}

function Search(val){
    let table="";
    if(select_search.value === "Search By Name"){
        
        for(let i=0 ; i<data.length ; i++){

        if(data[i].title.includes(val.toLowerCase())){
            
            table += `<tr>
        <td>${i+1}</td>
        <td>${data[i].title}</td>
        <td>${data[i].price}</td>
        <td>${data[i].incentive}</td>
        <td>${data[i].tex}</td>
        <td>${data[i].discount}</td>
        <td>${data[i].total}</td>
        <td>${data[i].select_dender}</td>
        <td><button onclick="Update(${i})" class="update">Update</button></td>
        <td><button onclick="Delete(${i})" class="delete">Delete</button></td>
    </tr>`
        }
    }

    }else if (select_search.value === "Search By ID"){
        let item_info=parseInt(val-1);
        if(item_info>=0 && item_info<data.length){
            let item=data[item_info];
            table += `<tr>
                <td>${item_info+1}</td>
                <td>${item.title}</td>
                <td>${item.price}</td>
                <td>${item.incentive}</td>
                <td>${item.tex}</td>
                <td>${item.discount}</td>
                <td>${item.total}</td>
                <td>${item.select_dender}</td>
                <td><button onclick="Update(${item_info})" class="update">Update</button></td>
                <td><button onclick="Delete(${item_info})" class="delete">Delete</button></td>
            </tr>`
            
        }
    }
        tbody.innerHTML=table;
        
}

btn_search.onclick=function(){
    show_data();
}


function get(){
    if(select_search.value === "Search By Name"){
        search.placeholder="Search By Name";
    }else{
        search.placeholder="Search By ID";
    }
}

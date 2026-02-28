const obj=[
{

        productName: "Amul Milk",
        itemId: 101,
        quantity: 20,
        category: "Food",
        price: 30
    },
    {
        productName: "Galaxy M14",
        itemId: 102,
        quantity: 5,
        category: "Mobile",
        price: 13999
    },
    {
        productName: "Pressure Cooker",
        itemId: 103,
        quantity: 8,
        category: "Kitchen",
        price: 2500
    },
    {
        productName: "LED Bulb",
        itemId: 104,
        quantity: 15,
        category: "Home Appliances",
        price: 199
    },
    {
        productName: "Headphones",
        itemId: 105,
        quantity: 12,
        category: "Electronics",
        price: 1499
    }
];
let items=[]
let editIndex=-1
const container=document.querySelector(".container2")
let form=document.querySelector("form")


function renderData(){
let sum=""
obj.forEach((e,id)=>{
    sum+=  `<div class="items"><h1 >Product Name : <span>${e.productName}</span> </h1>
                <h3>Quantity : <span>${e.quantity}</span></h3>
                <h3 >Category : <span>${e.category}</span></h3>
                <h3 >Price : <span>₹${e.price}</span></h3>
                <h3 >Item id :  <span>${e.itemId}</span></h3>
               <div class="btn">
                <button id=${id}>Edit</button>
                <button id=${id}>Remove</button></div></div>`

    container.innerHTML=sum

})
}
renderData()

// add-function

form.addEventListener("submit",(e)=>{
    e.preventDefault()

    let ob = {
      productName: e.target[0].value,
      itemId: Number(e.target[1].value),
      quantity: Number(e.target[2].value),
      category: e.target[3].value,
      price: Number(e.target[4].value)
    };

    if(editIndex==-1){
        obj.push(ob)
    }
    else{
        obj[editIndex]=ob
        editIndex=-1
    }
    form.reset()
    renderData()

})

// delete-function

container.addEventListener("click",(e)=>{
    if(e.target.id && e.target.innerHTML=="Remove"){
        obj.splice(Number(e.target.id),1)
        renderData()
    }

    if(e.target.id && e.target.innerHTML=="Edit"){
        editIndex=Number(e.target.id)
        let select=obj[editIndex]
        form[0].value = select.productName
        form[1].value = select.itemId
        form[2].value = select.quantity
        form[3].value = select.category
        form[4].value = select.price
    }

})




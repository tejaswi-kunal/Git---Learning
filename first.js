
// PlacingOrder
// PreparingOrder
// PickupOrder
// OrderDilevry



function PlaceOrder(cart)
{
    console.log("Talking With Dominos...");
    const prom=new Promise(function(resolve,reject){
        setTimeout(()=>{
            console.log("Order Placed");
            const order={orderId:221,food:cart,restr:"Dominos",address:"patna"};
            resolve(order);
        },2000)

        // else
        // {
        //     reject("Items Out Of Stock");
        // }
    })

    // at last we have to return the promise
    return prom;
}

function PreparingOrder(order)
{
    console.log("Prepration Of Pizza Is Started...");

    const prom=new Promise(function(resolve,reject){
        setTimeout(()=>{
            const restronant={tokenId:223,restro:order.restr,address:order.address};
            resolve(restronant);
            console.log("Order Prepared");
        },5000)
    })

    // at last we have to return the prom
    return prom;
}

function PickupOrder(restronant)
{
    console.log("Picking the order from the Dominos...");
    const prom=new Promise(function(resolve,reject){
        setTimeout(()=>{
            const DilevryLocation=restronant.address;
            console.log("Order Picked up By The Dilevery Boy");
            resolve(DilevryLocation);
        },2000) 
    })

    return prom;
}

function OrderDilevry(DilevryLocation)
{
    console.log("Arriving at the Dilevry Location");

    const prom=new Promise(function(resolve,reject){
        setTimeout(()=>{
            console.log("Order Dilevered");
            const ratings="5 Start";
            resolve(ratings);

        },2000)
    })

    return prom;
}

const cart=["pizza","coke","sandwich"];

console.log("hello bro");

PlaceOrder(cart)
.then(order=>PreparingOrder(order))
.then(restronant=>PickupOrder(restronant))
.then(DilevryLocation=>OrderDilevry(DilevryLocation))
.then(ratings=>console.log(ratings));

console.log("project comleted");
console.log("new html file implemented");

console.log("master again");
console.log("hello from the feature branch");

console.log("feture again");
console.log("lets see if the changes takes place or not");

console.log("bug resolved");
console.log("No new bug is present");
console.log("integrated the payement gateway");
console.log("debit card payment accepted");

console.log("Upi payment is also integrated");
console.log("now we will accept both debit and upi payments");
console.log("Latest Update");

console.log("collab with hdfc");
console.log("credit payement accepted");

console.log("footer");
// here we will build the feature of the website 
console.log("website footer established");
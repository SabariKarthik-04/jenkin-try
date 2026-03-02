import { CartModel } from "@/app/(type)/CartModel";
// import UserComponent from "@/app/users/UserCompent";



async function fetchCartData() {
    try {
        const res = await fetch("https://fakestoreapi.com/carts",{
            cache:"no-store"
        });
        if(!res.ok){
            throw new Error("Api Failed");
        }
        return await res.json();
    } catch (error) {
        console.log(error)
    }
}

async function fetchUserData(userId:string){
    try {
        const serverUrl = `https://fakestoreapi.com/users/${userId}`;
        const res = await fetch(serverUrl,{
            cache:"no-store"
        });
        if(!res.ok){
            throw new Error("Api Failed");
        }
        return await res.json();
    } catch (error) {
        console.log(error)
    }

}

async function findCartDataUsingUserID(userId:string):Promise<CartModel[]> {
    try {
        const carts:CartModel[] = await fetchCartData();
        let filterdCart:CartModel[] = [];
        for(let cart of carts){
            if(cart.userId === Number(userId)){
                filterdCart.push(cart);
            }
        }
        return filterdCart;
    } catch (error) {
        console.log("Something Went Wrong")
        return [];
    }
    
}

export default async function Cart({params}: {params: {userId:string}}) {
    const { userId } = await params;
    const cartData:CartModel[] = await findCartDataUsingUserID(userId);
    const user = await fetchUserData(userId);
    return(
        <>
            
            <div className="flex flex-col bg-white text-black m-3 rounded-xl justify-center">
                <p className="text-center">Products</p>
            {cartData.length===0?"No Product Data For Particular User ":cartData.map(cart=>(
                <div key={cart.id}>
                    {cart.products.map(prod=>(
                        <div className="ml-5 mt-2 mb-2" key={prod.productId}>
                            <p>ProductID : {prod.productId}</p>
                            <p>Product Quantity : {prod.quantity}</p>
                        </div>
                    ))}
                </div>
            ))}
            </div>

            <div className="m-3 p-3 h-45 rounded-2xl flex flex-col bg-white text-black">
                <p className="text-center">User Details</p>
                    <div>
                        <p>UserName : {user.username}</p>
                        <p>Name : {user.name.firstname + " " + user.name.lastname}</p>
                        <p>email : {user.email}</p>
                        <p>Phone : {user.phone}</p>
                        <p>Address : {user.address.street+",\n"+user.address.city+"\n"+user.address.zipcode} </p>
                </div>
            </div>

        </>
    )

}
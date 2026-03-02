import Link from "next/link";
import { UserModel } from "../(type)/UserModel";

export default function UserComponent(user:UserModel){
    return(
        <div className="m-3 p-5 border border-white w-75 h-60 rounded-2xl flex flex-col justify-between items-center bg-white
        -50 text-black hover:bg-blue-200 hover:transition">
                    <div>
                        <p>UserName : {user.username}</p>
                        <p>Name : {user.name.firstname + " " + user.name.lastname}</p>
                        <p>email : {user.email}</p>
                        <p>Phone : {user.phone}</p>
                        <p>Address : {user.address.street+",\n"+user.address.city+"\n"+user.address.zipcode} </p>
                    </div>
                    <div>
                        <Link href={`/cart/${user.id}`} className="p-3 px-8 bg-blue-500 rounded-2xl text-white  hover:bg-green-400 hover:text-black hover:transition">
                            cart
                        </Link>
                    </div>
        </div>
    )
}
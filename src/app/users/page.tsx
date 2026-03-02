"use client"

import { useEffect, useState } from "react";
import { UserModel } from "../(type)/UserModel";
import Link from "next/link";
import UserComponent from "./UserCompent";


function User(){
    
    const [users,setUsers] = useState<UserModel[]>();

    async function fetchData(){
        try {
            const res = await fetch("https://fakestoreapi.com/users");
            if(!res.ok){
                throw new Error("Something went wrong");
            }
            setUsers(await res.json());
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=>{
        fetchData()
    },[])
    return(
        <>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {users?.map(user=>(
                <UserComponent key={user.id} username={user.username} name={user.name} email={user.email} address={user.address} phone={user.phone} id={user.id} password={user.password} __V={user.__V}/>
                // <div key={user.id} className="m-3 p-5 border border-white w-75 h-60 rounded-2xl flex flex-col justify-between items-center">
                //     <div>
                //         <p>UserName : {user.username}</p>
                //         <p>Name : {user.name.firstname + " " + user.name.lastname}</p>
                //         <p>email : {user.email}</p>
                //         <p>Phone : {user.phone}</p>
                //         <p>Address : {user.address.street+",\n"+user.address.city+"\n"+user.address.zipcode} </p>
                //     </div>
                //     <div>
                //         <Link href={"/"} className="p-3 border border-white rounded-2xl">
                //             cart
                //         </Link>
                //     </div>
                // </div>
            ))}
            </div>
        </>
    )
}
export default User;
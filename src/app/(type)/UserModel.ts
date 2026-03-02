export type UserModel = {
    address:address,
    id:number,
    email:string,
    username:string,
    password:string,
    name:{
        firstname:string,
        lastname:string
    }
    phone:string,
    __V:number
}

type address = {
    geolocation:geolocation,
    city:string,
    street:string,
    number:number,
    zipcode:string
}
type geolocation={
    lat:string,
    long:string
}
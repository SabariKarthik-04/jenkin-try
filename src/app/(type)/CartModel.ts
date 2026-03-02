export type CartModel = {
    id:number,
    userId:number,
    date:string,
    products: prod[],
    __V:number  
}
type prod = {
    productId:number,
    quantity:number
}
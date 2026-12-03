"use client";
export type DemoOrder={id:string;createdAt:string;customer:{name:string;phone:string;city:string;address:string;note:string};items:{productId:string;name:string;price:number;quantity:number;shop:string}[];total:number;status:string};
const KEY="shop-rdc-orders";
export function readOrders():DemoOrder[]{if(typeof window==="undefined")return[];try{const v=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(v)?v:[]}catch{return[]}}
export function updateOrderStatus(id:string,status:string){const next=readOrders().map(order=>order.id===id?{...order,status}:order);localStorage.setItem(KEY,JSON.stringify(next));window.dispatchEvent(new Event("shop-rdc-orders-updated"));}
export function saveOrder(order:DemoOrder){const all=[order,...readOrders()];localStorage.setItem(KEY,JSON.stringify(all));window.dispatchEvent(new Event("shop-rdc-orders-updated"))}

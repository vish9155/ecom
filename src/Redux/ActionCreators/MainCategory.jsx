import { CREATE_MAINCATEGORY, DELETE_MAINCATEGORY, GET_MAINCATEGORY, UPDATE_MAINCATEGORY } from "../Constant";

export function CreateMainCategory(data){
    return{
        type:CREATE_MAINCATEGORY,
        payload:data
    }
}
export function GetMainCategory(){
    return{
        type:GET_MAINCATEGORY,
    }
}
export function UpdateMainCategory(data){
    return{
        type:UPDATE_MAINCATEGORY,
        payload:data
    }
}
export function DeleteMainCategory(data){
    return{
        type:DELETE_MAINCATEGORY,
        payload:data
    }
}
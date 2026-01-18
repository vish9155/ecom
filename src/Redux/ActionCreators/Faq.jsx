import { CREATE_FAQ, DELETE_FAQ, GET_FAQ, UPDATE_FAQ } from "../Constant";

export function CreateFaq(data){
    return{
        type:CREATE_FAQ,
        payload:data
    }
}
export function GetFaq(){
    return{
        type:GET_FAQ,
    }
}
export function UpdateFaq(data){
    return{
        type:UPDATE_FAQ,
        payload:data
    }
}
export function DeleteFaq(data){
    return{
        type:DELETE_FAQ,
        payload:data
    }
}
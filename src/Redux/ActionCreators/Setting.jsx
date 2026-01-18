import { CREATE_SETTING, DELETE_SETTING, GET_SETTING, UPDATE_SETTING } from "../Constant";

export function CreateSetting(data){
    return{
        type:CREATE_SETTING,
        payload:data
    }
}
export function GetSetting(){
    return{
        type:GET_SETTING,
    }
}
export function UpdateSetting(data){
    return{
        type:UPDATE_SETTING,
        payload:data
    }
}
export function DeleteSetting(data){
    return{
        type:DELETE_SETTING,
        payload:data
    }
}
import { combineReducers } from "@reduxjs/toolkit";
import MainCategoryReducer from "./MainCategoryReducer";
import BrandReducer from "./BrandReducer";
import SubCategoryReducer from "./SubCategoryReducer"
import FeatureReducer from "./FeatureReducer"
import FaqReducer from "./FaqReducer"
import ProductReducer from "./ProductReducer"
import SettingReducer from "./SettingReducer"
export default combineReducers({
    MainCategoryStateData: MainCategoryReducer,
    BrandStateData: BrandReducer,
    SubCategoryStateData: SubCategoryReducer,
    FeatureStateData: FeatureReducer,
    FaqStateData: FaqReducer,
    SettingStateData: SettingReducer,
    ProductStateData:ProductReducer
})
import { all } from "redux-saga/effects";
import MainCategorySagas from "./MainCategorySaga";
import BrandSagas from "./BrandSaga";
import SubCategorySagas from "./SubCategorySaga";
import ProductSagas from "./ProductSaga";
import FaqSagas from "./FaqSaga";
import FeatureSagas from "./FeatureSaga";
import SettingSagas from "./SettingSaga";
export default function*RootSagas(){
    yield all([
        MainCategorySagas(),
        BrandSagas(),
        SubCategorySagas(),
        ProductSagas(),
        FaqSagas(),
        FeatureSagas(),
        SettingSagas()
    ])
}
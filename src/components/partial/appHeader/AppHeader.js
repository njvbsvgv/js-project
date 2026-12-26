import { InjectStyle } from "../../../package/inject-style-file/InjectStyle.js"
import { useState } from "../../../package/state-management/index.js"
import { Logo } from "../../common/logo/Logo.js"
import { CustomBtn } from "../../UI/customBtn/CustomBtn.js"
import { CustomInput } from "../../UI/customInput/CustomInput.js"
import { AppNavigation } from "../appNavigation/AppNavigation.js"

InjectStyle("./src/components/partial/appHeader/appHeader.css")

export const AppHeader = () => {

    const [inputValue, setInputValue] = useState("")
    const [inputCategoryValue, setInputCategoryValue] = useState("")

    const changeInputHandler = (value) => {
        // console.log("value ==>", value)
        setInputValue(value)
    }

    const changeInputHandlerCategory = (value) => {
        setInputCategoryValue(value)
    }

    console.log("inputValue ==>", inputValue)


    return (`
        <div class="app-header">
            <div class="top">
                <div class="logo-control">
                    ${Logo()}
                </div>
                <div class="input-section">
                    ${CustomInput({
                        placeholder: "نام لباس ، برند یا ...",
                        bgFlag: true,
                        iconChildren: `<img src="./src/assets/icons/search.svg"/>`,
                        value: inputValue,
                        name: "search-input",
                        onInput: (value) => {changeInputHandler(value)}
                    })}
                    <input type="checkbox" name="input-check"/>
                </div>
                <div class="btn-control">
                    ${CustomBtn({
                        text: "ورود / ثبت نام",
                        type: "button",
                        iconSrc: "",
                        styleFlag: false,
                        onClick: () => {alert("خیلی خری که کلیک کردی😒")},
                        // customStyle: [
                        //     {styleKey: "width", styleValue: "400px"},
                        //     {styleKey: "height", styleValue: "400px"}
                        // ]
                        customClass: "custom-btn-font"
                    })}
                </div>
            </div>
            <div class="bottom">
                <div class="left"></div>
                <div class="right">
                    ${AppNavigation()}
                </div>
            </div>
        </div>
    `)
}
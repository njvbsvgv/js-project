import { InjectStyle } from "../../../package/inject-style-file/InjectStyle.js"

InjectStyle("./src/components/common/logo/logo.css")

export const Logo = () => {
    return (`
        <button class="logo-controller">
            <img src="./src/assets/icons/logo.svg" class="logo"/>
            <span class="logo-text">لوگو</span>
        </button>
    `)
}
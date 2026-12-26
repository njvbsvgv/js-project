import { html } from "../../../package/events/index.js"
import { InjectStyle } from "../../../package/inject-style-file/InjectStyle.js"

InjectStyle("./src/components/UI/customBtn/customBtn.css")

export const CustomBtn = ({
    text,
    type,
    iconSrc,
    styleFlag,
    onClick,
    customClass
}) => {

    if (styleFlag) {
        return (html`
            <button
                class="custom-btn btn-active ${customClass ? customClass : ""}"
                type="${type}"
                onclick=${() => {onClick()}}
            >${text}</button>
            ${iconSrc && iconSrc != "" ? `<img src="${iconSrc}"/>` : ""}
        `)
    }else {
        return (html`
            <button
                class="custom-btn btn-inactive ${customClass ? customClass : ""}"
                type="${type}"
                onclick=${() => {onClick()}}
            >${text}</button>
            ${iconSrc && iconSrc != "" ? `<img src="${iconSrc}"/>` : ""}
        `)
    }

}
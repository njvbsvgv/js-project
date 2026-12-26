import { html } from "../../../package/events/index.js"
import { InjectStyle } from "../../../package/inject-style-file/InjectStyle.js"

InjectStyle("./src/components/UI/customInput/customInput.css")

export const CustomInput = ({bgFlag, placeholder, iconChildren, name, customClass, value, onInput}) => {
    return (html`
        <div class="input-controller
            ${bgFlag ? "input-controller-bg" : "input-controller-nobg"}"
        >
            <input
                placeholder="${placeholder}"
                value="${value}"
                name="${name}"
                oninput=${(event) => {onInput(event.target.value)}}
            />
            ${iconChildren ? iconChildren : ""}
        </div>
    `)
}
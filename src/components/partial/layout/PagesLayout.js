import { InjectStyle } from "../../../package/inject-style-file/InjectStyle.js"
import { AppHeader } from "../appHeader/AppHeader.js"

InjectStyle("./src/components/partial/layout/pageLayout.css")

export const PagesLayout = ({children}) => {
    return (`
        <div class="page-layout-holder">
            <div class="page-layout-container">
                ${AppHeader()}
                ${children}
            </div>
        </div>
    `)
}
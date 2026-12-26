import { html } from "../../../package/events/index.js"
import { InjectStyle } from "../../../package/inject-style-file/InjectStyle.js"
import { useGetPathName, useNavigation } from "../../../package/router/router.js"

InjectStyle("./src/components/partial/appNavigation/appNavigation.css")

export const AppNavigation = () => {

    const appNavigationData = [
        {text: "صفحه اصلی", link: "/"},
        {text: "صفحه محصولات", link: "/products"},
    ]

    const pathName = useGetPathName()

    return (`
        <div class="app-navigation-container">
            ${appNavigationData.map((item) => {
                return (html`
                    <h4
                        class="appNavigation-text ${item.link == pathName ?
                            "appNavigation-text-active" : "appNavigation-text-inactive"}
                        "
                        onclick=${() => {useNavigation(item.link)}}
                    >${item.text}</h4>
                `)
            }).join("")}
        </div>
    `)
}
import { AppHeader } from "../../components/partial/appHeader/AppHeader.js"
import { PagesLayout } from "../../components/partial/layout/PagesLayout.js"
import { addToBasket } from "../../helper/addToBasket.js"
import { html } from "../../package/events/index.js"
import { useNavigation } from "../../package/router/router.js"

const ProductListPage = () => {

    const navigationHandler = () => {
        useNavigation("/")
    }

    // return (html`
    //     <div class="productlist-page">
    //         ${AppHeader()}
    //         <p>Welcome To Products Page...</p>
    //         <button onclick=${() => { navigationHandler() }}>Goto Landing Page</button>
    //     </div>
    // `)

    return PagesLayout({children: (`
        <div class="productlist-page">
            <p>Welcome To Products Page...</p>
        </div>
    `)})
}

export default ProductListPage
import { InjectStyle } from "../../../package/inject-style-file/InjectStyle.js"

InjectStyle("./src/components/partial/product-card/productCard.css")

export const ProductCard = () => {

    return (`
        <div class="product-card-container"></div>
    `)
}
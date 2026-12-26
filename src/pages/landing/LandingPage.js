import { AppHeader } from "../../components/partial/appHeader/AppHeader.js"
import { PagesLayout } from "../../components/partial/layout/PagesLayout.js"
import { ProductCard } from "../../components/partial/product-card/ProductCard.js"
import { AosAnimation } from "../../package/animation/aos-animation/AosAnimation.js"
import { html } from "../../package/events/index.js"
import { FramerMotion } from "../../package/animation/framer-motion/FramerMotion.js"
import { InjectStyle } from "../../package/inject-style-file/InjectStyle.js"
import { rebuildWebPages, useNavigation } from "../../package/router/router.js"
import { Swiper } from "../../package/slider/Swiper.js"
// import { Swiper } from "../../package/slider/swiper.js"
import { useState } from "../../package/state-management/index.js"
import { TextMotion } from "../../package/animation/text-motion/TextMotion.js"

InjectStyle("./src/pages/landing/landingPage.css")

// let counter = 0

const LandingPage = () => {

    const [counterState, setCounterState] = useState(0)
    const [userList, setUserList] = useState([{}, {}])
    const [x, setXState] = useState(true)

    const addCounterHandler = () => {
        setCounterState(counterState + 1)
    }

    // return (html`
    //     <div class="landing-page">
    //         ${AppHeader()}
    //         <div class="lading-container"></div>
    //     </div>
    // `)

    const sliderOneData = [
        {id: 1, src: "./src/assets/photos/landing/hero-slider/01.png"},
        {id: 1, src: "./src/assets/photos/landing/hero-slider/02.png"},
        {id: 1, src: "./src/assets/photos/landing/hero-slider/03.png"},
    ]

    const productData = [
        {id: 1, src: "./src/assets/photos/landing/hero-slider/01.png"},
        {id: 1, src: "./src/assets/photos/landing/hero-slider/02.png"},
        {id: 1, src: "./src/assets/photos/landing/hero-slider/03.png"},
        {id: 1, src: "./src/assets/photos/landing/hero-slider/01.png"},
        {id: 1, src: "./src/assets/photos/landing/hero-slider/02.png"},
        {id: 1, src: "./src/assets/photos/landing/hero-slider/03.png"},
        {id: 1, src: "./src/assets/photos/landing/hero-slider/01.png"},
        {id: 1, src: "./src/assets/photos/landing/hero-slider/02.png"},
        {id: 1, src: "./src/assets/photos/landing/hero-slider/03.png"},
        {id: 1, src: "./src/assets/photos/landing/hero-slider/01.png"},
        {id: 1, src: "./src/assets/photos/landing/hero-slider/02.png"},
        {id: 1, src: "./src/assets/photos/landing/hero-slider/03.png"},
    ]

    return PagesLayout({
        children: (`
            <div class="landing-page">
                ${TextMotion({
                    textTagName: "p",
                    className: "landing-welcome-text",
                    name: "landing-welcome-text",
                    text: "به صفحه اول اپلیکیشنمون خوش اومدید...",
                    delay: 0.1,
                    repeat: true,
                    repeatDelay: 2
                })}
                ${
                    FramerMotion({
                        tagName: "div",
                        className: "slider-controller",
                        transition: 1,
                        delay: 0.2,
                        // initial: [{key: "opacity", value: "0"}],
                        initial: {
                            position: "relative",
                            top: "-30px",
                            opacity: 0
                        },
                        // animate: [{key: "opacity", value: "1"}],
                        animate: {
                            top: "0",
                            opacity: 1
                        },
                        children: (`
                            ${Swiper({
                                sliderItemData: sliderOneData,
                                sliderName: "hero-slider",
                                rightBtnClassName: "slider-right-btn",
                                leftBtnClassName: "slider-left-btn",
                                transition: 0.5,
                                autoSlide: false,
                                // hoverStop: true,
                                slideNumber: 100,
                                slideChar: "%",
                                renderItem: (sliderItem) => {
                                    // console.log(sliderItem)
                                    return (`
                                        <img src="${sliderItem.src}" style="width: 100%;"/>
                                    `)
                                }
                            })}
                            <img
                                src="/public/icons/arrow-light.svg"
                                class="slider-btn slider-right-btn"
                            />
                            <img
                                src="/public/icons/arrow-light.svg"
                                class="slider-btn slider-left-btn"
                            />
                        `)
                    })
                }
                ${
                    FramerMotion({
                        tagName: "div",
                        className: "product-slider",
                        initial: {
                            position: "relative",
                            visibility: "hidden",
                            opacity: 0,
                            scale: 0.8
                        },
                        animate: {
                            visibility: "visible",
                            opacity: 1,
                            scale: 1
                        },
                        isScroll: true,
                        scrollRepeat: true,
                        delay: 1,
                        transition: 0.8,
                        children: (`
                            ${Swiper({
                                sliderItemData: productData,
                                sliderName: "product-slider",
                                rightBtnClassName: "product-slider-right-btn",
                                leftBtnClassName: "product-slider-left-btn",
                                autoSlider: false,
                                slideNumber: 250,
                                slideChar: "px",
                                transition: 0.4,
                                itemWidthAuto: true,
                                viewGap: 20,
                                // itemLength: sliderOneData.length,
                                renderItem: (sliderItem) => {
                                    return (`
                                        ${ProductCard()}
                                    `)
                                }
                            })}
                            <img
                                src="/public/icons/arrow-light.svg"
                                class="slider-btn product-slider-right-btn"
                            />
                            <img
                                src="/public/icons/arrow-light.svg"
                                class="slider-btn product-slider-left-btn"
                            />
                        `)
                    })
                }
                ${
                    FramerMotion({
                        tagName: "div",
                        className: "fffff",
                        delay: 1.5,
                        transition: 0.8,
                        isScroll: true,
                        scrollRepeat: true,
                        initial: {
                            position: "relative",
                            top: "-30px",
                            opacity: 0
                        },
                        // animate: [{key: "opacity", value: "1"}],
                        // scrollRepeat: true,
                        animate: {
                            top: "0",
                            opacity: 1
                        },
                        children: ""
                    })
                }
                ${
                    FramerMotion({
                        tagName: "div",
                        className: "fffff",
                        delay: 1.5,
                        transition: 0.8,
                        isScroll: true,
                        scrollRepeat: true,
                        initial: {
                            position: "relative",
                            top: "-30px",
                            opacity: 0
                        },
                        // animate: [{key: "opacity", value: "1"}],
                        // scrollRepeat: true,
                        animate: {
                            top: "0",
                            opacity: 1
                        },
                        children: ""
                    })
                }
            </div>
        `)
    })
}

export default LandingPage




// const LandingPage = () => {

//     const [counterState, setCounterState] = useState(0)
//     const [userList, setUserList] = useState([{}, {}])
//     const [x, setXState] = useState(true)

//     const addCounterHandler = () => {
//         setCounterState(counterState + 1)
//     }

//     // return (html`
//     //     <div class="landing-page">
//     //         ${AppHeader()}
//     //         <div class="lading-container"></div>
//     //     </div>
//     // `)

//     const sliderOneData = [
//         {id: 1, src: "./src/assets/photos/landing/hero-slider/01.png"},
//         {id: 1, src: "./src/assets/photos/landing/hero-slider/02.png"},
//         {id: 1, src: "./src/assets/photos/landing/hero-slider/03.png"},
//     ]

//     const productData = [
//         {id: 1, src: "./src/assets/photos/landing/hero-slider/01.png"},
//         {id: 1, src: "./src/assets/photos/landing/hero-slider/02.png"},
//         {id: 1, src: "./src/assets/photos/landing/hero-slider/03.png"},
//         {id: 1, src: "./src/assets/photos/landing/hero-slider/01.png"},
//         {id: 1, src: "./src/assets/photos/landing/hero-slider/02.png"},
//         {id: 1, src: "./src/assets/photos/landing/hero-slider/03.png"},
//         {id: 1, src: "./src/assets/photos/landing/hero-slider/01.png"},
//         {id: 1, src: "./src/assets/photos/landing/hero-slider/02.png"},
//         {id: 1, src: "./src/assets/photos/landing/hero-slider/03.png"},
//         {id: 1, src: "./src/assets/photos/landing/hero-slider/01.png"},
//         {id: 1, src: "./src/assets/photos/landing/hero-slider/02.png"},
//         {id: 1, src: "./src/assets/photos/landing/hero-slider/03.png"},
//     ]

//     return PagesLayout({
//         children: (`
//             <div class="landing-page">
//                 <p>Welcome To Landing Page...</p>
//                 ${
//                     FramerMotion({
//                         tagName: "div",
//                         className: "slider-controller",
//                         transition: 1,
//                         delay: 0.5,
//                         // initial: [{key: "opacity", value: "0"}],
//                         initial: {
//                             position: "relative",
//                             top: "-150px",
//                             visibility: "hidden",
//                             opacity: "0"
//                         },
//                         // animate: [{key: "opacity", value: "1"}],
//                         animate: {
//                             position: "relative",
//                             top: "0",
//                             visibility: "visible",
//                             opacity: "1"
//                         },
//                         children: (`
//                             ${Swiper({
//                                 sliderItemData: sliderOneData,
//                                 sliderName: "hero-slider",
//                                 rightBtnClassName: "slider-right-btn",
//                                 leftBtnClassName: "slider-left-btn",
//                                 transition: 0.5,
//                                 autoSlide: false,
//                                 hoverStop: true,
//                                 renderItem: (sliderItem) => {
//                                     console.log(sliderItem)
//                                     return (`
//                                         <img src="${sliderItem.src}" style="width: 100%;"/>
//                                     `)
//                                 }
//                             })}
//                             <img
//                                 src="/public/icons/arrow-light.svg"
//                                 class="slider-btn slider-right-btn"
//                             />
//                             <img
//                                 src="/public/icons/arrow-light.svg"
//                                 class="slider-btn slider-left-btn"
//                             />
//                         `)
//                     })
//                 }
                
//             </div>
//         `)
//     })
// }

// export default LandingPage




// ${
//                     FramerMotion({
//                         tagName: "div",
//                         className: "product-slider",
//                         initial: [
//                             {key: "position", value: "relative"},
//                             {key: "visibility", value: "hidden"},
//                             {key: "opacity", value: "0"},
//                             {key: "top", value: "-150px"}
//                         ],
//                         animate: [
//                             {key: "visibility", value: "visible"},
//                             {key: "opacity", value: "1"},
//                             {key: "top", value: "0"}
//                         ],
//                         delay: 1,
//                         transition: 0.8,
//                         children: (`
//                             ${Swiper({
//                                 sliderItemData: productData,
//                                 sliderName: "product-slider",
//                                 rightBtnClassName: "product-slider-right-btn",
//                                 leftBtnClassName: "product-slider-left-btn",
//                                 autoSlider: false,
//                                 slideNumber: 250,
//                                 slideChar: "px",
//                                 transition: 0.4,
//                                 itemWidthAuto: true,
//                                 viewGap: 20,
//                                 // itemLength: sliderOneData.length,
//                                 renderItem: (sliderItem) => {
//                                     return (`
//                                         ${ProductCard()}
//                                     `)
//                                 }
//                             })}
//                             <img
//                                 src="/public/icons/arrow-light.svg"
//                                 class="slider-btn product-slider-right-btn"
//                             />
//                             <img
//                                 src="/public/icons/arrow-light.svg"
//                                 class="slider-btn product-slider-left-btn"
//                             />
//                         `)
//                     })
//                 }
import { InjectStyle } from "../inject-style-file/InjectStyle.js"

InjectStyle("./src/package/slider/swiper.css")

export const Swiper = ({
    sliderItemData,
    renderItem,
    sliderName,
    rightBtnClassName,
    leftBtnClassName,
    slideNumber,
    slideChar,
    transition,
    autoSlider,
    itemWidthAuto,
    viewGap
    // itemLength
}) => {

    let position =0

    document.addEventListener("DOMContentLoaded", () => {
        const rightBtn = document.querySelector(`.${rightBtnClassName}`)
        const leftBtn = document.querySelector(`.${leftBtnClassName}`)

        const galleryElem = document.querySelector(`[name=${sliderName}]`)

        console.log("galleryElem ==>", galleryElem)

        let stopNumber = 0

        rightBtn.addEventListener("click", () => {

            if (position < stopNumber || stopNumber == 0) {
                // position += slideNumber
                position = viewGap ? (position + slideNumber) + viewGap : (position + slideNumber)

                if (stopNumber == 0) {
                    stopNumber = 
                    
                    position * (sliderItemData.length - 1)
                }

                console.log("stopNumber ==>", stopNumber)

                galleryElem.style.left = `${position}${slideChar}`
                console.log("position ==>", position)
            }
        })

        leftBtn.addEventListener("click", () => {
            if (position > 0) {
                // position -= slideNumber
                position = viewGap ? (position - slideNumber) + viewGap : (position - slideNumber)
                galleryElem.style.left = `${position}${slideChar}`
                // console.log("position ==>", position)
            }
        })


        if (autoSlider) {

            let autoSlideInterval = null

            const autoSlideFn = () => {
                // let autoSlideInterval = null
                // if (clearFlag) {
                    autoSlideInterval = setInterval(() => {
                        if (position < stopNumber || stopNumber == 0) {
                            position = position * (sliderItemData.length % 100)
            
                            if (stopNumber == 0) {
                                stopNumber = position * (sliderItemData.length - 1)
                            }
            
                            galleryElem.style.left = `${position}${slideChar}`
    
                            console.log("position ==>", position)
                            // console.log("stopNumber ==>", stopNumber)
                        }
                    }, 3000)
                // }else {
                    // clearInterval(autoSlideInterval)
                // }
            }

            autoSlideFn(true)

            galleryElem.addEventListener("mouseenter", () => {
                clearInterval(autoSlideInterval)
            })

            galleryElem.addEventListener("mouseout", () => {
                autoSlideFn(true)
            })
        }
    })

    return (`
        <div class="swiper-slider-holder">
            <div
                class="swiper-slider-gallery"
                name="${sliderName}"
                style="transition: ${transition}s; gap: ${viewGap}px"
            >
                ${sliderItemData.map((item, index) => {
                    return (`
                        <div class="swiper-slider-item" style="width: ${itemWidthAuto ? "auto" : "100%"};">
                            ${renderItem(item)}
                        </div>
                    `)}).join("")
                }
            </div>
        </div>
    `)
}
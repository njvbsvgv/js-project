export const FramerMotion = ({
    tagName,
    className,
    initial,
    animate,
    transition,
    isScroll,
    scrollRepeat,
    delay,
    children
}) => {

    const id = `motion-${Math.random().toString(36).slice(2, 9)}`;

    let initialStyle = ""

    for (let initialS in initial) {
        initialStyle = `${initialStyle} ${initialS}: ${initial[initialS]};`
    }

    requestAnimationFrame(() => {
        const element = document.getElementById(id)
        // console.log("element ==>", element)
        if (isScroll) {
            document.addEventListener("scroll", () => {
                const elementRect = element.getBoundingClientRect()
    
                const elementY = (Math.round(elementRect.top), Math.round(elementRect.bottom)) + Math.round(elementRect.height)
    
                if ((Math.round(window.pageYOffset) + 50) > elementY) {
                    // alert(element.getAttribute("name"))
                    for (let animateStyle in animate) {
                        // console.log("animateStyle ==>", animateStyle)
                        element.style.transition = `${transition}s`
                        element.style[animateStyle] = animate[animateStyle]
                    }
                }else {
                    if (scrollRepeat) {
                        for (let animateStyle in initial) {
                            // console.log("animateStyle ==>", animateStyle)
                            element.style.transition = `${transition}s`
                            element.style[animateStyle] = initial[animateStyle]
                        }
                    }
                }
            })
        }else {
            setTimeout(() => {
                // animate.map((animateStyle) => {
                //     element.style[animateStyle.key] = animateStyle.value
                // })
                for (let animateStyle in animate) {
                    // console.log("animateStyle ==>", animateStyle)
                    element.style.transition = `${transition}s`
                    element.style[animateStyle] = animate[animateStyle]
                }
                // flag = true
            }, delay * 1000)
        }
    })

    return (`
        <${tagName}
            id="${id}"
            class="${className}"
            style="transition: ${transition}s ${initialStyle}"
        >
            ${children}
        </${tagName}>
    `)
}
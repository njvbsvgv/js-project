// export const AosAnimation = ({dataAos}) => {
//     // const element = document.createElement("div")

//     // const clientrect = element.getBoundingClientRect()

//     // console.log("clientrect ==>", clientrect)

//     requestAnimationFrame(() => {
//         // console.log("time ==>", time)

//         const newElement = document.querySelector(`[name=${dataAos}]`)

//         const clientrect = newElement.getBoundingClientRect()

//         document.addEventListener("scroll", (event) => {
//             const pageYOffset = Math.round(window.scrollY)
//             const elementY = Math.round(clientrect.top) + Math.round(clientrect.bottom)
//             console.log("pageYOffset ==>", pageYOffset)
//             console.log("elementY ==>", elementY)
//         })
//     })
// }



// export const AosAnimation = ({ dataAos }) => {

//     requestAnimationFrame(() => {

//         const element = document.querySelector(`[name="${dataAos}"]`);

//         if (!element) return;

//         // موقعیت عنصر نسبت به ابتدای صفحه
//         const elementPosition =
//             Math.round(element.getBoundingClientRect().top) + Math.round(window.scrollY);

//         const animation = () => {

//             const scrollPosition = Math.round(window.scrollY);

//             // نقطه شروع انیمیشن
//             const triggerPosition =
//                 scrollPosition + window.innerHeight * 0.8;

//             if (triggerPosition >= elementPosition) {

//                 alert("hghjg")
//                 element.classList.add("aos-animate");

//                 window.removeEventListener("scroll", animation);
//             }
//         };

//         window.addEventListener("scroll", animation);

//         animation();
//     });
// };


export const AosAnimation = ({ elementName }) => {

    requestAnimationFrame(() => {

        const element = document.querySelector(`[name=${elementName}]`)

        const rootElement = document.getElementById("root")
        // const rootElementRect = rootElement.getBoundingClientRect()

        document.addEventListener("scroll", (event) => {
            // console.log("document ==>", document)

            const elementRect = element.getBoundingClientRect()

            const elementY = (Math.round(elementRect.top), Math.round(elementRect.bottom)) + Math.round(elementRect.height)

            // const rootElementY = rootElementRect.height

            // console.log("elementRect ==>", elementRect)
            // console.log("elementY ==>", elementY)
            // console.log("rootElementY ==>", rootElementY)

            // console.log(Math.round(window.pageYOffset))

            // console.log("element element ==>", element)

            if (Math.round(window.pageYOffset) > elementY) {
                // alert(element.getAttribute("name"))
                
            }
        })

    })

}



// export const AosAnimation = ({ elementName }) => {
//     requestAnimationFrame(() => {

//         const element = document.querySelector(`[name="${elementName}"]`);

//         if (!element) return;

//         const elementPosition =
//             element.getBoundingClientRect().top + window.scrollY;

//         const documentHeight =
//             document.documentElement.scrollHeight;

//         const animation = () => {

//             const pageYOffset =
//                 document.documentElement.scrollTop;

//             const viewportHeight =
//                 window.innerHeight;

//             const triggerPosition =
//                 pageYOffset + viewportHeight * 0.8;

//             if (triggerPosition >= elementPosition) {

//                 // element.classList.add("aos-animate");
//                 console.log("vsfbsfb")
//                 // document.removeEventListener("scroll", animation);
//             }
//         };

//         document.addEventListener("scroll", animation);

//         animation();
//     });
// };
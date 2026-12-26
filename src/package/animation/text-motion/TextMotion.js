// export const TextMotion = ({ textTagName, text, className, name, delay, repeat, repeatDelay }) => {

//     requestAnimationFrame(() => {
//         const textElement = document.querySelector(`[name=${name}]`)

//         let playNumber = -1
//         let flag = true
//         let waitingFlag = false

//         const textLength = text.length - 1

//         const interval = setInterval(() => {

//             if (repeat) {
//                 if (playNumber == textLength) {
//                     flag = false
//                 }
//                 if (playNumber == -1) {
//                     flag = true
//                 }
//             }

//             if (repeat && playNumber === textLength && flag) {
//                 waitingFlag = true;

//                 setTimeout(() => {
//                     waitingFlag = false;
//                 }, (repeatDelay || 0) * 1000);

//                 return;
//             }

//             if ((playNumber < textLength) && flag) {
//                 playNumber++
//                 if (!repeat && playNumber === textLength) {
//                     clearInterval(interval)
//                 }
//                 const sliceText = text.slice(0, playNumber)
//                 textElement.innerHTML = sliceText
//             }
//             else {
//                 // if (repeatDelay) {
//                 //     setTimeout(() => {
//                 //         playNumber = playNumber - 1
//                 //         const sliceText = text.slice(0, playNumber)
//                 //         // console.log("sliceText ==>", sliceText)
//                 //         textElement.innerHTML = sliceText
//                 //     }, repeatDelay * 1000)
//                 // } else {
//                     playNumber = playNumber - 1
//                     const sliceText = text.slice(0, playNumber)
//                     // console.log("sliceText ==>", sliceText)
//                     textElement.innerHTML = sliceText
//                 // }
//             }

//         }, delay * 1000)
//     })

//     return (`
//         <${textTagName} class="${className}" name="${name}"></${textTagName}>
//     `)
// }


export const TextMotion = ({
    textTagName,
    text,
    className,
    name,
    delay,
    repeat,
    repeatDelay
}) => {

    requestAnimationFrame(() => {

        const textElement = document.querySelector(`[name="${name}"]`);

        if (!textElement) return;

        let playNumber = -1;
        let flag = true;
        let waiting = false;

        const textLength = text.length - 1;

        const interval = setInterval(() => {

            if (waiting) return;

            if (repeat && playNumber === textLength && flag) {
                flag = false;
                waiting = true;

                setTimeout(() => {
                    waiting = false;
                }, (repeatDelay || 0) * 1000);

                return;
            }

            if (playNumber === 0 && !flag) {
                flag = true;
            }

            if (flag) {
                playNumber++;
            } else {
                playNumber--;
            }

            textElement.textContent = text.slice(0, playNumber + 1);

            if (!repeat && playNumber === textLength) {
                clearInterval(interval);
            }

        }, delay * 1000);

    });

    return `
        <${textTagName} class="${className}" name="${name}"></${textTagName}>
    `;
};
//GMAIL CHECKER

const gmailInput = document.querySelector('#gmail_input')
const gmailButton = document.querySelector('#gmail_button')
const gmailResult = document.querySelector('#gmail_result')

const gmailRegExp = /^[a-zA-Z0-9._%+-]{3,}@gmail\.com$/

gmailButton.addEventListener('click', () => {
    const value = gmailInput.value

    if (gmailRegExp.test(value)) {
        gmailResult.innerHTML = 'OK'
        gmailResult.style.color = 'green'
    } else {
        gmailResult.innerHTML = 'ERROR'
        gmailResult.style.color = 'red'
    }
})

//MOVING BLOCK

const parentBlock = document.querySelector('.parent_block')
const childBlock = document.querySelector('.child_block')


let position = 0
const offsetWidth = parentBlock.clientWidth - childBlock.offsetWidth

const moveBlock = () => {
    position++
    childBlock.style.left = position + 'px'
    if (position < offsetWidth) {
        requestAnimationFrame(moveBlock)
    }
}
moveBlock()

//передвижение по вертикале во второй домашке
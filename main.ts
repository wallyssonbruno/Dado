input.onGesture(Gesture.Shake, function () {
    dado = 0
    dado += randint(1, 6)
    basic.showNumber(dado)
    basic.clearScreen()
})
let dado = 0
basic.showLeds(`
    # . . . .
    # # . . .
    # # # . .
    # # . . .
    # . . . .
    `)
basic.showLeds(`
    # # # # #
    . # # # .
    . . # . .
    . . . . .
    . . . . .
    `)
basic.showLeds(`
    . . . . #
    . . . # #
    . . # # #
    . . . # #
    . . . . #
    `)
basic.showLeds(`
    . . . . .
    . . . . .
    . . # . .
    . # # # .
    # # # # #
    `)

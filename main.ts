input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    serial.mp3_play_track(3, 4)
})
serial.mp3_connect(DigitalPin.C16, DigitalPin.C17)
basic.showNumber(1)

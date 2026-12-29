input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    serial.mp3_play_track(1, 11, serial.e_mp3_repeat.folder)
})
serial.mp3_onTrackStartedEvent(function (ordner, titel) {
    basic.showNumber(titel)
})
serial.mp3_connect(SerialPin.C16, SerialPin.C17)
basic.showNumber(1)

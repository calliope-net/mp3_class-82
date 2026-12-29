input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    basic.clearScreen()
    serial.mp3_play_track(2, 3, serial.e_mp3_repeat.folder)
})
serial.mp3_onTrackStartedEvent(function (ordner, titel) {
    serial.plot25LED(3, ordner)
    serial.plot25LED(4, titel)
})
serial.mp3_onTrackCompletedEvent(function (ordner, titel) {
    serial.plot25LED(0, ordner)
    serial.plot25LED(1, titel)
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    basic.clearScreen()
    serial.mp3_play_track(2, 3, serial.e_mp3_repeat.playlist)
})
serial.mp3_connect(SerialPin.C16, SerialPin.C17)
serial.mp3_set_playlist(0, 1, 11)
serial.mp3_set_playlist(1, 4, 3)
basic.showNumber(1)

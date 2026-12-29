input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    basic.clearScreen()
    serial.mp3_play_track(2, 3, serial.e_mp3_repeat.folder)
})
serial.mp3_onTrackStartedEvent(function (ordner, titel) {
    serial.plot25LED(3, ordner)
    serial.plot25LED(4, titel)
    oled.oled_write_text(0, 0, 15, "" + ordner + " " + titel)
})
serial.mp3_onTrackCompletedEvent(function (ordner, titel) {
    serial.plot25LED(0, ordner)
    serial.plot25LED(1, titel)
    oled.oled_write_text(1, 0, 15, "" + ordner + " " + titel)
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    basic.clearScreen()
    serial.mp3_play_track(2, 3, serial.e_mp3_repeat.playlist)
})
let oled: serial.oled_class = null
serial.mp3_connect(SerialPin.C16, SerialPin.C17)
serial.mp3_set_playlist(0, 1, 11)
serial.mp3_set_playlist(1, 4, 3)
oled = serial.oled_new(serial.oled_pages.y64, false, true)
oled.oled_write_text(7, 0, 15, serial.oled_text("mp3_class-82"), serial.oled_align.right)
basic.showNumber(1)

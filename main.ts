serial.mp3.ondisplay_event(function (zeile, von, bis, text) {
    oled.write_text(zeile, von, bis, text)
})
input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    basic.clearScreen()
    serial.mp3.play(5, 13, serial.mp3.e_repeat.playlist)
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    basic.clearScreen()
    serial.mp3.play(1, 11, serial.mp3.e_repeat.folder)
})
let r = 0
let oled: serial.oled_class = null
oled = serial.oled.oled_new(serial.oled.pages.y64, false, true)
oled.write_text(7, 0, 15, serial.oled.serial_oled_text("mp3_class-82"), serial.oled.align.right)
serial.mp3.connect(SerialPin.C16, SerialPin.C17)
serial.mp3.set_volume(20)
serial.mp3.set_playlist(0, 1, 11)
serial.mp3.set_playlist(4, 4, 1)
serial.mp3.set_playlist(2, 6, 4)
basic.showNumber(1)
basic.forever(function () {
    if (serial.mp3.has_response(serial.mp3.e_response.PLAY_TRACK)) {
        r = serial.mp3.pop_response(serial.mp3.e_response.PLAY_TRACK)
        serial.advanced.plot25LED(3, Math.idiv(r, 1000))
        serial.advanced.plot25LED(4, r % 1000)
        basic.setLedColor(0x0000ff)
        serial.mp3.display_playlist()
    } else if (serial.mp3.has_response(serial.mp3.e_response.TrackFinished)) {
        r = serial.mp3.pop_response(serial.mp3.e_response.TrackFinished)
        serial.advanced.plot25LED(0, Math.idiv(r, 1000))
        serial.advanced.plot25LED(1, r % 1000)
        basic.setLedColor(0xff0000)
        serial.mp3.display_playlist()
    } else if (serial.mp3.has_response(serial.mp3.e_response.TRACK_NOT_FOUND)) {
        r = serial.mp3.pop_response(serial.mp3.e_response.TRACK_NOT_FOUND)
        basic.setLedColor(0xffff00)
    } else if (serial.mp3.has_response(serial.mp3.e_response.RESPONSE)) {
        r = serial.mp3.pop_response(serial.mp3.e_response.RESPONSE)
        oled.log_text(serial.advanced.hex(r, "0x"), 9)
    } else {
    	
    }
})

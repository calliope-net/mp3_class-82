serial.mp3.ondisplay_event(function (zeile, von, bis, text) {
    oled.write_text(zeile, von, bis, text)
})
input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    serial.mp3.run_command(serial.mp3.e_command.PLAY_PREVIOUS_TRACK)
})
input.onButtonEvent(Button.AB, input.buttonEventClick(), function () {
    serial.mp3.run_command(serial.mp3.e_command.STOP)
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    serial.mp3.run_command(serial.mp3.e_command.PLAY_NEXT_TRACK)
})
input.onButtonEvent(Button.A, input.buttonEventValue(ButtonEvent.Hold), function () {
    if (serial.mp3.status(serial.mp3.e_status.play_status) == 0) {
        basic.clearScreen()
        serial.mp3.play(5, 3, serial.mp3.e_repeat.einmal)
    } else if (serial.mp3.status(serial.mp3.e_status.play_status) == 1) {
        serial.mp3.run_command(serial.mp3.e_command.PAUSE)
    } else if (serial.mp3.status(serial.mp3.e_status.play_status) == 2) {
        serial.mp3.run_command(serial.mp3.e_command.RESUME)
    }
})
input.onButtonEvent(Button.B, input.buttonEventValue(ButtonEvent.Hold), function () {
    basic.clearScreen()
    serial.mp3.playlist_clear(0)
    serial.mp3.playlist_set(0, 1, 11)
    serial.mp3.playlist_set(4, 4, 1)
    serial.mp3.playlist_set(2, 6, 4)
    serial.mp3.play(1, 4, serial.mp3.e_repeat.playlist)
})
function keypad_ (zeichencode: number) {
    serial.advanced.comment(serial.advanced.serial_advanced_text("*=42 #=35 0=48 9=57"))
    if (zeichencode == 42) {
        if (eingabe == "*") {
            serial.mp3.playlist_edit_next()
        } else {
            eingabe = "*"
        }
    } else if (zeichencode == 35) {
        if (eingabe == "*") {
            eingabe = ""
        } else if (serial.advanced.between(eingabe.length, 5, 6)) {
            serial.mp3.playlist_set(-1, parseFloat(eingabe.substr(1, eingabe.length - 4)), parseFloat(eingabe.substr(-3, 3)))
            eingabe = "*"
            serial.mp3.playlist_edit_next()
        } else if (eingabe == "*0") {
            serial.mp3.playlist_set(-1, 0, 0)
            eingabe = "*"
        }
    } else if (serial.advanced.between(zeichencode, 48, 57)) {
        if (serial.advanced.between(eingabe.length, 1, 5) && eingabe.charAt(0) == "*") {
            eingabe = "" + eingabe + String.fromCharCode(zeichencode)
        } else if (eingabe.length >= 6 && eingabe.charAt(0) == "*") {
            eingabe = "*" + eingabe.substr(2, 4) + String.fromCharCode(zeichencode)
        }
    }
    return eingabe
}
let key_string = ""
let key_code = 0
let r = 0
let eingabe = ""
let oled: serial.oled_class = null
oled = serial.oled.oled_new(serial.oled.pages.y64, false, true)
oled.write_text(7, 0, 15, serial.oled.serial_oled_text("mp3_class-82"), serial.oled.align.right)
serial.mp3.connect(SerialPin.C16, SerialPin.C17)
serial.mp3.set_volume(25)
eingabe = ""
basic.forever(function () {
    serial.advanced.comment(serial.advanced.serial_advanced_text("1. mp3 Modul Status auswerten"))
    if (serial.mp3.has_response(serial.mp3.e_response.PLAY_TRACK)) {
        r = serial.mp3.pop_response(serial.mp3.e_response.PLAY_TRACK)
        serial.advanced.plot25LED(3, Math.idiv(r, 1000))
        serial.advanced.plot25LED(4, r % 1000)
        basic.setLedColor(0x0000ff)
        serial.mp3.playlist_display()
    } else if (serial.mp3.has_response(serial.mp3.e_response.TrackFinished)) {
        r = serial.mp3.pop_response(serial.mp3.e_response.TrackFinished)
        serial.advanced.plot25LED(0, Math.idiv(r, 1000))
        serial.advanced.plot25LED(1, r % 1000)
        basic.setLedColor(0xff0000)
        serial.mp3.playlist_display()
    } else if (serial.mp3.has_response(serial.mp3.e_response.TRACK_NOT_FOUND)) {
        r = serial.mp3.pop_response(serial.mp3.e_response.TRACK_NOT_FOUND)
        basic.setLedColor(0xffff00)
    } else if (serial.mp3.has_response(serial.mp3.e_response.ModuleReady)) {
        r = serial.mp3.pop_response(serial.mp3.e_response.ModuleReady)
        basic.showNumber(r)
    } else if (serial.mp3.has_response(serial.mp3.e_response.RESPONSE)) {
        r = serial.mp3.pop_response(serial.mp3.e_response.RESPONSE)
        oled.log_text(serial.advanced.hex(r, "x"), 9)
    } else {
    	
    }
    serial.advanced.comment(serial.advanced.serial_advanced_text("2. Playlist bearbeiten mit Keypad"))
    if (serial.key.connected()) {
        key_code = serial.key.read()
        if (key_code > 0) {
            key_string = serial.mp3.playlist_edit(key_code, 9)
            serial.mp3.playlist_display()
        }
    }
})

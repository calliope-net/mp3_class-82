serial.mp3.mp3_onresponse_event(function (response) {
    if (response_list.indexOf(response) == -1) {
        if (response_list.length >= 8) {
            response_list.shift()
        }
        response_list.push(response)
    }
    for (let Index = 0; Index <= response_list.length - 1; Index++) {
        oled.oled_write_text(Index, 0, 15, response_list[Index])
    }
})
input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    basic.clearScreen()
    serial.mp3.mp3_play_track(2, 3, serial.mp3.e_mp3_repeat.folder)
})
serial.mp3.mp3_onTrackCompletedEvent(function (ordner, titel) {
    serial.plot25LED(0, ordner)
    serial.plot25LED(1, titel)
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    basic.clearScreen()
    serial.mp3.mp3_play_track(2, 3, serial.mp3.e_mp3_repeat.playlist)
})
serial.mp3.mp3_onTrackStartedEvent(function (ordner, titel) {
    serial.plot25LED(3, ordner)
    serial.plot25LED(4, titel)
})
let oled: serial.oled_class = null
let response_list: serial.mp3.YX5300.ResponseType[] = []
response_list = []
oled = serial.oled_new(serial.oled_pages.y64, false, true)
oled.oled_write_text(7, 0, 15, serial.oled_text("mp3_class-82"), serial.oled_align.right)
serial.mp3.mp3_connect(SerialPin.C16, SerialPin.C17)
serial.mp3.mp3_set_playlist(0, 1, 11)
serial.mp3.mp3_set_playlist(1, 2, 4)
basic.showNumber(1)

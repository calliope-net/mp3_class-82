namespace serial  // serialmp3.ts
    /*
Hier sind die wichtigsten Quellen zum Nachschlagen der Hex-Befehle und Rückgabewerte:
• Offizielles Chip-Datenblatt (PDF): Das originale YX5300-24SS Datasheet V1.0 (GitHub) beschreibt den Chip selbst inklusive Pinout und des kompletten seriellen Protokolls.
https://github.com/0xcafed00d/yx5300/blob/master/docs/YX5300-24SS%20Datasheet%20V1.0.pdf

• Modul-Handbuch (PDF): Das Catalex Serial MP3 Player Manual (PDF) erklärt speziell die fertige Platine (Pins, Spannungsversorgung 3,2–5,2 V, 9600 Baud) und listet alle 10-Byte-Befehlspakete mit Beispielen auf.
https://geekmatic.in.ua/pdf/Catalex_MP3_board.pdf

• Deutsche Übersicht & Befehlsreferenz: Auf Makershop.de (YX5300/YX6300 Modul) findest du ein deutsches Datenblatt, ein Tutorial sowie eine direkte Befehlsreferenz als PDF.
https://www.makershop.de/module/audio/yx5300-mp3/

• Praxistipps & SD-Karten-Struktur: Eine sehr gute Erklärung (inklusive typischer Stolperfallen bei der Ordnerstruktur 01/001xxx.mp3) bietet Wolles Elektronikkiste. [1] (https://geekmatic.in.ua/pdf/Catalex_MP3_board.pdf), [2] (https://github.com/0xcafed00d/yx5300/blob/master/docs/YX5300-24SS%20Datasheet%20V1.0.pdf), [3] (https://www.makershop.de/module/audio/yx5300-mp3/), [4] (https://wolles-elektronikkiste.de/en/mp3-player-yx5300)
https://wolles-elektronikkiste.de/en/mp3-player-yx5300

Die wichtigsten Eckdaten aus dem Datenblatt auf einen Blick

• Kommunikation: UART TTL (3,3 V / 5 V kompatibel), fest auf 9600 Baud.
• Befehlsformat (10 Bytes): 7E FF 06 [CMD] [FEEDBACK] [DAT1] [DAT2] [CS_H] [CS_L] EF (wobei die 2-Byte-Checksumme CS_H/CS_L bei vielen Modulen optional ist, weshalb oft auch 8-Byte-Pakete ohne Checksumme akzeptiert werden).
• Dateisystem: FAT16 oder FAT32 (Micro-SD bis 32 GB), Ordner zweistellig (01 bis 99), Dateien dreistellig beginnend (001...mp3 bis 255...mp3). [1] (https://wolles-elektronikkiste.de/en/mp3-player-yx5300), [2] (https://geekmatic.in.ua/pdf/Catalex_MP3_board.pdf), [3] (https://envistiamall.com/es/blogs/learn/yx5300-uart-ttl-serial-control-mp3-music-player-module-user-guide), [4] (https://forum.arduino.cc/t/serial-mp3-player-yx5300/1019813)

    */ {
    export namespace mp3 {

        let mp3: mp3_class = null

        export let ondisplay_eventhandler: (zeile: number, von: number, bis: number, text: string) => void


        // ========== group="Serial MP3 Player YX6300" subcategory="MP3 Player" color=#000080

        //% group="Serial MP3 Player YX6300" subcategory="MP3 Player" color=#000080
        //% block="MP3 Player RX %rx TX %tx" weight=8
        //% rx.defl=SerialPin.C16 tx.defl=SerialPin.C17
        export function connect(rx: SerialPin, tx: SerialPin): void {
            mp3 = new mp3_class(rx, tx)
            mp3.run_command(e_run_command.RESET)
            mp3.run_command(e_run_command.UNMUTE)
            mp3.set_volume(30)
        }

        //% group="Serial MP3 Player YX6300" subcategory="MP3 Player" color=#000080
        //% block="Lautstärke %volume" weight=6
        //% volume.min=0 volume.max=30 volume.defl=20
        export function set_volume(volume: number): void {
            if (mp3) mp3.set_volume(volume)
        }

        export const enum e_status {
            //% block="Ordner"
            folder,
            //% block="Titel"
            track,
            //% block="Lautstärke"
            volume,
            //% block="Abspielstatus (1=Playing)"
            play_status,            // 0 Stopped, 1 Playing, 2 Paused
            //% block="Wiederholen (4=Playlist)"
            repeat_mode,            // 0 einmal, 1 wiederholen, 2 folder, 4 playlist
        }

        //% group="Serial MP3 Player YX6300" subcategory="MP3 Player" color=#000080
        //% block="MP3 %e" weight=4
        export function status(e: e_status): number {
            return mp3 ? mp3.status(e) : 0
            /* 
                        if (mp3) {
                            switch (e) {
                                case e_status.folder:
                                    return mp3.folder
                                case e_status.track:
                                    return mp3.track
                                case e_status.volume:
                                    return mp3.volume
                                case e_status.play_status:
                                    return mp3.play_status
                                case e_status.repeat_mode:
                                    return mp3.repeat_mode // :e_repeat
                                default:
                                    return 0
                            }
                        } else
                            return 0 */
        }

        export const enum e_repeat {
            einmal = 0,
            wiederholen = 1,
            //% block="Ordner bis Ende"
            folder = 2,
            //% block="Playlist"
            playlist = 4
        }



        // ========== group="MP3 Kommandos" subcategory="MP3 Player" color=#000080

        //% group="MP3 Kommandos" subcategory="MP3 Player" color=#000080
        //% block="spiele Ordner %ordner Titel %titel || %repeat" weight=8
        //% ordner.min=1 ordner.max=99 ordner.defl=1 titel.min=1 titel.max=255 titel.defl=1
        //% e_mp3_repeat.defl=eMp3Repeat.einmal
        export function play(ordner: number, titel: number, repeat = e_repeat.einmal): void {
            if (mp3) mp3.play(ordner, titel, repeat)
            /* if (mp3) {
                if (repeat === e_repeat.playlist) {
                    if (mp3.playlist_empty())   // nur wenn leer, die Parameter rein schreiben
                        mp3.playlist_set(0, ordner, titel) //mp3.playlist[0] = ordner * 1000 + titel
                    // sonst werden die Parameter ordner, titel ignoriert
                    mp3.folder = mp3.playlist_ordner(mp3.play_index)// Math.idiv(mp3.playlist[mp3.play_index], 1000)  // 0 xx___ Ordner bis 99
                    mp3.track = mp3.playlist_titel(mp3.play_index) // mp3.playlist[mp3.play_index] % 1000             // 1 __xxx Track bis 255
                } else {
                    mp3.folder = ordner
                    mp3.track = titel // Math.min(Math.max(titel, 1), YX5300.MAX_TRACKS_PER_FOLDER)
                    if (repeat === e_repeat.folder)
                        mp3.playlist_clear(0) // gespielte Titel werden angehängt (in mp3.play_track())
                    else // e_repeat.einmal e_repeat.wiederholen
                        mp3.playlist_set(0, ordner, titel) // mp3.playlist[0] = ordner * 1000 + titel // den einen Titel an [0] eintragen
                }
                mp3.play_index = 0                                          // Playlist von vorn beginnen
                mp3.repeat_mode = repeat // Parameter
                mp3.max_tracks_in_folder = mp3.MAX_TRACKS_PER_FOLDER

                mp3.play_track() // nur bei e_repeat.folder werden alle Titel angehängt
            } */
        }

        //% group="MP3 Kommandos" subcategory="MP3 Player" color=#000080
        //% block="MP3 %command" weight=5
        export function run_command(command: e_run_command): void { // sendet seriell an mp3 Modul
            if (mp3)
                mp3.run_command(command)
            /*   switch (command) {
                  case e_run_command.PLAY_NEXT_TRACK:
                      if (mp3.track < mp3.max_tracks_in_folder) {
                          mp3.track++ // += 1
                          if (mp3.repeat_mode !== e_repeat.folder) {
                              mp3.repeat_mode = e_repeat.folder // damit erscheint der Titel in der Playlist
                              mp3.playlist_clear(1) // ab 2. Eintrag, aktueller bleibt stehen
                          }
                          mp3.play_track()
                      }
                      break
                  case e_run_command.PLAY_PREVIOUS_TRACK:
                      if (mp3.track > 1)
                          mp3.track-- // -= 1
                      if (mp3.repeat_mode !== e_repeat.folder) {
                          mp3.repeat_mode = e_repeat.folder // damit erscheint der Titel in der Playlist
                          mp3.playlist_clear(1)
                      }
                      mp3.play_track()
                      break
                  case e_run_command.INCREASE_VOLUME:
                      set_volume(mp3.volume + 1)
                      break
                  case e_run_command.DECREASE_VOLUME:
                      set_volume(mp3.volume - 1)
                      break
                  case e_run_command.PAUSE:
                      mp3.play_status = 2
                      //mp3.send_command(YX5300.pause())
                      mp3.serial_write(e_command.PAUSE,0,0)
                      break
                  case e_run_command.RESUME:
                      mp3.play_status = 1
                      //mp3.send_command(YX5300.resume())
                      mp3.serial_write(e_command.RESUME, 0, 0)
                      break
                  case e_run_command.STOP:
                      mp3.play_status = 0 // 0 Stopped, 1 Playing, 2 Paused
                      //mp3.send_command(YX5300.stop())
                      mp3.serial_write(e_command.STOP, 0, 0)
                      break
                  case e_run_command.MUTE:
                      //mp3.send_command(YX5300.mute())
                      mp3.serial_write(e_command.MUTE, 0, 1)
                      break
                  case e_run_command.UNMUTE:
                      //mp3.send_command(YX5300.unmute())
                      mp3.serial_write(e_command.MUTE, 0, 0)
                      break

                  case e_run_command.RANDOM:
                      //mp3.send_command(YX5300.playRandom()) // ergänzt
                      mp3.serial_write(e_command.PLAY_RANDOM, 0, 0)
                      break
                  case e_run_command.RESET:
                      //mp3.send_command(YX5300.reset()) // ergänzt
                      mp3.serial_write(e_command.RESET, 0, 0)
                      basic.pause(800)
                      //mp3.send_command(YX5300.selectDeviceTfCard())
                      mp3.serial_write(e_command.SELECT_DEVICE, 0, 2)
                      basic.pause(200)
                      break
              } // switch */
        }

        export const enum e_run_command {
            //% block="spiele nächsten Titel"
            PLAY_NEXT_TRACK,
            //% block="spiele vorherigen Titel"
            PLAY_PREVIOUS_TRACK,
            //% block="Lautstärke erhöhen"
            INCREASE_VOLUME,
            //% block="Lautstärke senken"
            DECREASE_VOLUME,
            //% block="pausieren"
            PAUSE,
            //% block="fortsetzen"
            RESUME,
            //% block="stoppen"
            STOP,
            //% block="stumm schalten"
            MUTE,
            //% block="laut schalten"
            UNMUTE,
            //% block="spiele zufälligen Titel"
            RANDOM,
            RESET,

            //QUERY_VOLUME,
            //QUERY_TRACK,
            //QUERY_FOLDER_TRACK_COUNT,
            //QUERY_FOLDER_COUNT
        }



        // ========== group="Response" subcategory="MP3 Player" color=#000080

        //% group="Response" subcategory="MP3 Player" color=#000080
        //% block="wenn %e" weight=5
        export function has_response(e: e_response) {
            return mp3 ? mp3.has_response(e) : false
        }

        //% group="Response" subcategory="MP3 Player" color=#000080
        //% block="Antwort abholen %e" weight=4
        export function pop_response(e: e_response) {
            return mp3 ? mp3.pop_response(e) : -1
        }



        // ========== group="Playlist" subcategory="MP3 Player" color=#000080

        //% group="Playlist" subcategory="MP3 Player" color=#000080
        //% block="Playlist löschen ab %start_index" weight=9
        //% start_index.min=0 start_index.max=7 start_index.defl=0
        export function playlist_clear(start_index: number) {
            if (mp3) mp3.playlist_clear(start_index)
        }

        //% group="Playlist" subcategory="MP3 Player" color=#000080
        //% block="Playlist %index Ordner %ordner Titel %titel" weight=8
        //% index.min=0 index.max=7 index.defl=0
        //% ordner.min=1 ordner.max=99 ordner.defl=1 titel.min=1 titel.max=255 titel.defl=1
        export function playlist_set(index: number, ordner: number, titel: number) {
            if (mp3) mp3.playlist_set(index, ordner, titel)
        }

        //% group="Playlist" subcategory="MP3 Player" color=#000080
        //% block="Playlist anzeigen || Display von %von bis %bis" weight=6
        //% von.min=0 von.max=15 von.defl=0 
        //% bis.min=0 bis.max=15 bis.defl=7
        export function playlist_display(von?: number, bis?: number) {
            if (mp3) mp3.playlist_display(von, bis)
        }

        //% group="Playlist" subcategory="MP3 Player" color=#000080
        //% block="Playlist bearbeiten Zeichencode %zeichencode || Display von %von bis %bis" weight=4
        //% von.min=0 von.max=15 von.defl=8 
        //% bis.min=0 bis.max=15 bis.defl=15
        export function playlist_edit(zeichencode: number, von?: number, bis?: number) {
            return mp3 ? mp3.playlist_edit(zeichencode, von, bis) : ""
        }

        //% group="Playlist" subcategory="MP3 Player" color=#000080
        //% block="Display" weight=2
        //% draggableParameters=reporter
        export function ondisplay_event(cb: (zeile: number, von: number, bis: number, text: string) => void) {
            ondisplay_eventhandler = cb
        }



        // ========== ENUMs

        export const enum e_response {
            // --- keine Response, beim Starten (Taste oder TrackFinished)  ---
            //% block="Titel beginnt"
            PLAY_TRACK = 0x03,

            // --- Automatische Ereignisse (unaufgefordert) ---
            //% block="SD-Karte eingesteckt (0x3A)"
            CardInserted = 0x3A,
            //% block="SD-Karte entfernt (0x3B)"
            CardRemoved = 0x3B,
            //% block="Titel beendet (0x3D)"
            TrackFinished = 0x3D,
            //% block="Player bereit / Reset (0x3F)"
            ModuleReady = 0x3F,
            //% block="Titel nicht gefunden (0x40)"
            TRACK_NOT_FOUND = 0x40,//    Error = 0x40,

            // --- Antworten auf Abfragen (Query) ---
            //% block="Status (0x42)"
            Status = 0x42,
            //% block="Lautstärke (0x43)"
            Volume = 0x43,
            //% block="Equalizer (0x44)"
            Equalizer = 0x44,
            //% block="Anzahl Titel auf SD (0x48)"
            TotalTracks = 0x48,
            //% block="Aktueller Titel (0x4C)"
            CurrentTrack = 0x4C,
            //% block="Anzahl Titel im Ordner (0x4E)"
            FolderTracks = 0x4E,
            //% block="Anzahl Ordner (0x4F)"
            TotalFolders = 0x4F,

            //% block="irgend eine Response"
            RESPONSE = 0
        }
        /* 
                export const enum e_command {
                    // 0x01 bis 0x19: Reine Steuerbefehle (Play, Pause, Lautstärke, Ordner wählen usw.).
                    //PLAY_NEXT_TRACK = 0x01, // CommandCode.PLAY_TRACK, 0x00, track
                    //PLAY_PREV_TRACK = 0x02,   //CommandCode.PLAY_PREV_TRACK, 0x00, 0x00
                    PLAY_TRACK = 0x03,	// CommandCode.PLAY_TRACK, 0x00, track
                    INCREASE_VOLUME = 0x04,	// CommandCode.INCREASE_VOLUME, 0x00, 0x00
                    DECREASE_VOLUME = 0x05,	// CommandCode.DECREASE_VOLUME, 0x00, 0x00
                    SET_VOLUME = 0x06,	// CommandCode.SET_VOLUME, 0x00, clippedVolume
                    REPEAT_TRACK = 0x08,	// CommandCode.REPEAT_TRACK, 0x00, track
                    SELECT_DEVICE = 0x09,	// CommandCode.SELECT_DEVICE, 0x00, 0x02
                    RESET = 0x0c,	// CommandCode.RESET, 0x00, 0x00
                    RESUME = 0x0d,	// CommandCode.RESUME, 0x00, 0x00
                    PAUSE = 0x0e,	// CommandCode.PAUSE, 0x00, 0x00
                    PLAY_TRACK_FROM_FOLDER = 0x0f,	// CommandCode.PLAY_TRACK_FROM_FOLDER, folder, track
                    STOP = 0x16,	// CommandCode.STOP, 0x00, 0x00
                    REPEAT_FOLDER = 0x17,	// CommandCode.REPEAT_FOLDER, folder, 0x02
                    PLAY_RANDOM = 0x18,	// CommandCode.PLAY_RANDOM, 0x00, 0x00
                    REPEAT_CURRENT_TRACK = 0x19,	// CommandCode.REPEAT_CURRENT_TRACK, 0x00, 0x00 enableRepeatModeForCurrentTrack
                   //CommandCode.REPEAT_CURRENT_TRACK, 0x00, 0x01 CommandCode.REPEAT_CURRENT_TRACK, 0x00, 0x01
                    MUTE = 0x1a,	// CommandCode.MUTE, 0x00, 0x01 mute
                    // CommandCode.MUTE, 0x00, 0x00 unmute
        
                    // QUERY bedeutet - es kommt eine Response • 0x41 bis 0x4F: Reine Abfragen (Queries wie 0x48, 0x4C, 0x4E).
                    QUERY_STATUS = 0x42,//CommandCode.QUERY_STATUS, 0x00, 0x00
                    QUERY_VOLUME = 0x43,//CommandCode.QUERY_VOLUME, 0x00, 0x00
                    QUERY_TOTAL_TRACK_COUNT = 0x48, //CommandCode.QUERY_TOTAL_TRACK_COUNT, 0x00, 0x00 // liefert die Gesamtanzahl aller abspielbaren Audiodateien (MP3/WAV) auf der gesamten SD-Karte zurück.
                    QUERY_TRACK = 0x4c,             // CommandCode.QUERY_TRACK, 0x00, 0x00 // aktuellen Titel abfragen, globaler FAT-Dateiindex auf der gesamten SD Karte, nicht im Ordner
                    QUERY_FOLDER_TRACK_COUNT = 0x4e,// CommandCode.QUERY_FOLDER_TRACK_COUNT, 0x00, folder // Anzahl der Titel in dem als Parameter übergebenen Ordner
                    QUERY_FOLDER_COUNT = 0x4f       // CommandCode.QUERY_FOLDER_COUNT, 0x00, 0x00 // alle FAT Ordner, Unterordner auch versteckte
                }
         */
        // ==========  YX5300 asynchronous serial port control commands

        //namespace YX5300 {
        /*    export const REQUIRED_PAUSE_BETWEEN_COMMANDS_MILLIS = 300
           export const MAX_TRACKS_PER_FOLDER = 255

            const enum CommandCode {
               //PLAY_NEXT_TRACK = 0x01, // 0x01 bis 0x19: Reine Steuerbefehle (Play, Pause, Lautstärke, Ordner wählen usw.).
               //PLAY_PREV_TRACK = 0x02,
               PLAY_TRACK = 0x03,
               INCREASE_VOLUME = 0x04,
               DECREASE_VOLUME = 0x05,
               SET_VOLUME = 0x06,
               REPEAT_TRACK = 0x08,
               SELECT_DEVICE = 0x09,
               RESET = 0x0c,
               RESUME = 0x0d,
               PAUSE = 0x0e,
               PLAY_TRACK_FROM_FOLDER = 0x0f,
               STOP = 0x16,
               REPEAT_FOLDER = 0x17,
               PLAY_RANDOM = 0x18,
               REPEAT_CURRENT_TRACK = 0x19,
               MUTE = 0x1a,

               // QUERY bedeutet - es kommt eine Response • 0x41 bis 0x4F: Reine Abfragen (Queries wie 0x48, 0x4C, 0x4E).
               QUERY_STATUS = 0x42,
               QUERY_VOLUME = 0x43,
               QUERY_TOTAL_TRACK_COUNT = 0x48, // liefert die Gesamtanzahl aller abspielbaren Audiodateien (MP3/WAV) auf der gesamten SD-Karte zurück.
               QUERY_TRACK = 0x4c,             // aktuellen Titel abfragen, globaler FAT-Dateiindex auf der gesamten SD Karte, nicht im Ordner
               QUERY_FOLDER_TRACK_COUNT = 0x4e,// Anzahl der Titel in dem als Parameter übergebenen Ordner
               QUERY_FOLDER_COUNT = 0x4f       // alle FAT Ordner, Unterordner auch versteckte
           } */

        /*   export const enum ResponseType {
              RESPONSE_INVALID = 0x00,
              RESPONSE_START_BYTE = 0x7e,
              RESPONSE_VER_BYTE = 0xff,
              RESPONSE_ENDING_BYTE = 0xef,
              //TF_CARD_INSERT = 0x3a,
              //TF_CARD_REMOVE = 0x3b,          // eingefügt
              TRACK_COMPLETED = 0x3d,
              INIT = 0x3f,                    // eingefügt
              TRACK_NOT_FOUND = 0x40,
              //ACK = 0x41,
 
              // QUERY bedeutet - es kommt eine Response mit dem CommandCode
              QUERY_STATUS = 0x42,
              QUERY_VOLUME = 0x43,
              QUERY_TOTAL_TRACK_COUNT = 0x48, // eingefügt
              QUERY_TRACK = 0x4c,
              QUERY_FOLDER_TRACK_COUNT = 0x4e,
              QUERY_FOLDER_COUNT = 0x4f,
          } */
        /*
1. Aktive Abfrage per 0x48 (QUERY_TOTAL_TRACK_COUNT) oder 0x3F (QUERY_ONLINE_DEVICES):
    • Über 0x48: Sende 0x48 (Gesamtanzahl der Tracks). Kommt eine Zahl > 0 zurück, steckt eine lesbare SD-Karte mit MP3s drin. Kommt 0 zurück oder antwortet der Chip mit dem Fehlercode 0x40 (ERROR) (Parameter 0x01 = Modul beschäftigt / keine Karte bzw. 0x03 / 0x04 = SD-Karte nicht gefunden / Lesefehler), fehlt die Karte.
    • Über 0x3F (Initialisierung / Online-Geräte abfragen): Sendest du 7E FF 06 3F 00 00 00 FE BC EF, antwortet der Chip ebenfalls mit 0x3F. Steht in Byte 6 (DAT2) der Wert 0x02 (Bit 1 gesetzt), ist die TF-/SD-Karte online und bereit. Steht dort 0x00, ist keine Karte eingelegt.
2. Live-Überwachung im Betrieb (0x3A und 0x3B kombinieren):
    • Wenn du den Status dauerhaft in einer Variable sdKarteVorhanden: boolean aktuell halten willst, kombinierst du am besten beides:
        • Beim Start einmalig mit 0x3F (oder 0x48) prüfen, ob die Karte schon drin steckt.
        • In deinem handleResponse() zusätzlich auf 0x3A (TF_CARD_INSERT) -> true und 0x3B (TF_CARD_REMOVE) -> false reagieren, falls jemand die Karte im laufenden Betrieb zieht oder einsteckt.
        */
        /*  let commandBuffer: Buffer = null

         function composeSerialCommand(command: CommandCode, dataHigh: number, dataLow: number): Buffer {
             if (!commandBuffer) {
                 commandBuffer = Buffer.create(8) // pins.createBuffer(8)
                 commandBuffer[0] = 0x7e // commandBuffer.setNumber(NumberFormat.UInt8LE, 0, 0x7e)
                 commandBuffer[1] = 0xff // commandBuffer.setNumber(NumberFormat.UInt8LE, 1, 0xff)
                 commandBuffer[2] = 0x06 // commandBuffer.setNumber(NumberFormat.UInt8LE, 2, 0x06)
                 commandBuffer[4] = 0x00 // commandBuffer.setNumber(NumberFormat.UInt8LE, 4, 0x00)
                 commandBuffer[7] = 0xef // commandBuffer.setNumber(NumberFormat.UInt8LE, 7, 0xef)
             }
             commandBuffer[3] = command // commandBuffer.setNumber(NumberFormat.UInt8LE, 3, command)
             commandBuffer[5] = dataHigh // commandBuffer.setNumber(NumberFormat.UInt8LE, 5, dataHigh)
             commandBuffer[6] = dataLow // commandBuffer.setNumber(NumberFormat.UInt8LE, 6, dataLow)
             return commandBuffer
         } */

        //export function next(): Buffer {
        //    return composeSerialCommand(CommandCode.PLAY_NEXT_TRACK, 0x00, 0x00) // in der FAT Index Reihenfolge
        //}

        //export function previous(): Buffer {
        //    return composeSerialCommand(CommandCode.PLAY_PREV_TRACK, 0x00, 0x00)
        //}
        /* 
                    export function playTrack(track: number): Buffer {
                        return composeSerialCommand(CommandCode.PLAY_TRACK, 0x00, track)
                    }
        
                    export function increaseVolume(): Buffer {
                        return composeSerialCommand(CommandCode.INCREASE_VOLUME, 0x00, 0x00)
                    }
        
                    export function decreaseVolume(): Buffer {
                        return composeSerialCommand(CommandCode.DECREASE_VOLUME, 0x00, 0x00)
                    }
        
                    export function setVolume(volume: number): Buffer {
                        const clippedVolume = Math.min(Math.max(volume, 0), 30)
                        return composeSerialCommand(CommandCode.SET_VOLUME, 0x00, clippedVolume)
                    }
        
                    export function repeatTrack(track: number): Buffer {
                        return composeSerialCommand(CommandCode.REPEAT_TRACK, 0x00, track)
                    }
        
                    export function selectDeviceTfCard(): Buffer {
                        return composeSerialCommand(CommandCode.SELECT_DEVICE, 0x00, 0x02)
                    }
        
                    // RESET
                    export function reset(): Buffer {
                        return composeSerialCommand(CommandCode.RESET, 0x00, 0x00)
                    }
        
        
        
                    export function resume(): Buffer {
                        return composeSerialCommand(CommandCode.RESUME, 0x00, 0x00)
                    }
        
                    export function pause(): Buffer {
                        return composeSerialCommand(CommandCode.PAUSE, 0x00, 0x00)
                    }
        
                    export function playTrackFromFolder(track: number, folder: number): Buffer {
                        return composeSerialCommand(CommandCode.PLAY_TRACK_FROM_FOLDER, folder, track)
                    }
        
                    // QUERY bedeutet - es kommt eine Response mit dem CommandCode
                    export function queryStatus(): Buffer {
                        return composeSerialCommand(CommandCode.QUERY_STATUS, 0x00, 0x00)
                    }
        
                    export function queryVolume(): Buffer {
                        return composeSerialCommand(CommandCode.QUERY_VOLUME, 0x00, 0x00)
                    }
        
                    export function queryTotalTrackCount(): Buffer {
                        return composeSerialCommand(CommandCode.QUERY_TOTAL_TRACK_COUNT, 0x00, 0x00) // neu
                    }
        
                    export function queryTrack(): Buffer {
                        return composeSerialCommand(CommandCode.QUERY_TRACK, 0x00, 0x00)
                    }
        
                    export function queryFolderTrackCount(folder: number): Buffer {
                        return composeSerialCommand(CommandCode.QUERY_FOLDER_TRACK_COUNT, 0x00, folder)
                    }
        
                    export function queryFolderCount(): Buffer {
                        return composeSerialCommand(CommandCode.QUERY_FOLDER_COUNT, 0x00, 0x00)
                    }
                    // QUERY bedeutet - es kommt eine Response mit dem CommandCode
        
        
                    export function stop(): Buffer {
                        return composeSerialCommand(CommandCode.STOP, 0x00, 0x00)
                    }
        
                    export function repeatFolder(folder: number): Buffer {
                        return composeSerialCommand(CommandCode.REPEAT_FOLDER, folder, 0x02)
                    }
        
                    export function playRandom(): Buffer {
                        return composeSerialCommand(CommandCode.PLAY_RANDOM, 0x00, 0x00)
                    }
        
                    export function enableRepeatModeForCurrentTrack(): Buffer {
                        return composeSerialCommand(CommandCode.REPEAT_CURRENT_TRACK, 0x00, 0x00)
                    }
        
                    function disableRepeatMode(): Buffer {
                        return composeSerialCommand(CommandCode.REPEAT_CURRENT_TRACK, 0x00, 0x01)
                    }
        
                    export function mute(): Buffer {
                        return composeSerialCommand(CommandCode.MUTE, 0x00, 0x01)
                    }
        
                    export function unmute(): Buffer {
                        return composeSerialCommand(CommandCode.MUTE, 0x00, 0x00)
                    }
         */
        /* export function decodeResponseBuffer(response: Buffer): Response {
            if (response.length != 10)
                return { type: ResponseType.RESPONSE_INVALID }
 
            if (response[0] != ResponseType.RESPONSE_START_BYTE)
                return { type: ResponseType.RESPONSE_INVALID }
 
            if (response[1] != ResponseType.RESPONSE_VER_BYTE)
                return { type: ResponseType.RESPONSE_INVALID }
 
            if (response[9] != ResponseType.RESPONSE_ENDING_BYTE)
                return { type: ResponseType.RESPONSE_INVALID }
 
            const type = response[3] //.getNumber(NumberFormat.UInt8LE, 3)
 
            const payload = (response[5] << 8) | response[6]
 
            return { type: type, payload: payload }
        } */
        /*
Byte-Index	Bedeutung	Wert (Hex)	Erklärung
0	Start-Byte	0x7E	Paketbeginn
1	Version	0xFF	    Protokollversion
2	Länge	0x06	    Anzahl der folgenden Bytes bis zur Checksumme
3	Response-Code 0x4C	Antwort auf QUERY_TRACK (STS_PLAYING)
4	Feedback	0x00	Standardmäßig 0x00
5	Track High-Byte (DAT1)	z. B. 0x00	Oberes Byte der Titelnummer
6	Track Low-Byte (DAT2)	z. B. 0x03	Unteres Byte der Titelnummer (hier: Track 3)
7	Checksum High	0xFE	Prüfsumme High-Byte
8	Checksum Low	0xAC	Prüfsumme Low-Byte
9	End-Byte	0xEF	Paketende
        */
        //   }
    }
} // serialmp3.ts

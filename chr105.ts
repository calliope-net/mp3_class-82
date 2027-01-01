
namespace serial // chr105.ts
/*

*/ {
    export namespace chr105 {

        // ========== group="Zeichensatz" color="#007FFF" subcategory="Display Keypad"

        //% group="Zeichensatz" color="#003FFF" subcategory="Display Keypad"
        //% block="105 Zeichen" weight=9
        //% blockSetVariable=chr
        export function chr105_new() {
            return new chr105_class()
        }

    } // export namespace chr105

    // namespace serial

    export class chr105_class {

        constructor() {

        }

        //% group="Zeichensatz" color="#003FFF" subcategory="Display Keypad"
        //% block="105 Zeichen %chr %charcode %buffer %offset %length" weight=8
        //% inlineInputMode=inline
        public getchar(charcode: number, buffer: Buffer, offset: number, length: number) {
            const glyph = this.get5x8char(charcode) // 5 Zeichen String oder ""

            // length Bytes werden immer in Buffer geschrieben
            // wenn glyph weniger Bytes zurück gibt, wird 0 in Buffer geschrieben
            for (let b = 0; b < length; b++) {
                buffer[offset + b] = (b < glyph.length) ? glyph.charCodeAt(b) : 0
            }
            // Auf dem Calliope liefert charCodeAt(b) direkt das exakte 8-Bit-Byte (0..255)!
        }

        private get5x8char(charcode: number): string { // return 5 Byte String oder ""
            if (charcode >= 0x20 && charcode <= 0x7F) {
                switch (charcode & 0xF0) { // 16 string-Elemente je 8 Byte = 128
                    case 0x20:
                        return "\x00\x00\x00\x00\x00\x00\x5F\x00\x00\x00\x00\x07\x00\x07\x00\x14\x7F\x14\x7F\x14\x24\x2A\x7F\x2A\x12\x23\x13\x08\x64\x62\x36\x49\x55\x22\x50\x00\x05\x03\x00\x00\x1C\x22\x41\x00\x00\x41\x22\x1C\x00\x00\x08\x2A\x1C\x2A\x08\x08\x08\x3E\x08\x08\xA0\x60\x00\x00\x00\x08\x08\x08\x08\x08\x60\x60\x00\x00\x00\x20\x10\x08\x04\x02".substr((charcode & 0x0F) * 5, 5)
                    //         (  " "               , "!"               , """               , "#"               , "$"               , "%"               , "&"               , "'"               , "("               , ")"               , "*"               , "+"               , ","               , "-"               , "."               , "/"               )
                    case 0x30:
                        return "\x3E\x51\x49\x45\x3E\x00\x42\x7F\x40\x00\x62\x51\x49\x49\x46\x22\x41\x49\x49\x36\x18\x14\x12\x7F\x10\x27\x45\x45\x45\x39\x3C\x4A\x49\x49\x30\x01\x71\x09\x05\x03\x36\x49\x49\x49\x36\x06\x49\x49\x29\x1E\x00\x36\x36\x00\x00\x00\xAC\x6C\x00\x00\x08\x14\x22\x41\x00\x14\x14\x14\x14\x14\x41\x22\x14\x08\x00\x02\x01\x51\x09\x06".substr((charcode & 0x0F) * 5, 5)
                    //         (  "0"               , "1"               , "2"               , "3"               , "4"               , "5"               , "6"               , "7"               , "8"               , "9"               , ":"               , ";"               , "<"               , "="               , ">"               , "?"               )
                    case 0x40:
                        return "\x32\x49\x79\x41\x3E\x7E\x09\x09\x09\x7E\x7F\x49\x49\x49\x36\x3E\x41\x41\x41\x22\x7F\x41\x41\x22\x1C\x7F\x49\x49\x49\x41\x7F\x09\x09\x09\x01\x3E\x41\x41\x51\x72\x7F\x08\x08\x08\x7F\x41\x7F\x41\x00\x00\x20\x40\x41\x3F\x01\x7F\x08\x14\x22\x41\x7F\x40\x40\x40\x40\x7F\x02\x0C\x02\x7F\x7F\x04\x08\x10\x7F\x3E\x41\x41\x41\x3E".substr((charcode & 0x0F) * 5, 5)
                    //         (  "@"               , "A"               , "B"               , "C"               , "D"               , "E"               , "F"               , "G"               , "H"               , "I"               , "J"               , "K"               , "L"               , "M"               , "N"               , "O"               )
                    case 0x50:
                        return "\x7F\x09\x09\x09\x06\x3E\x41\x51\x21\x5E\x7F\x09\x19\x29\x46\x26\x49\x49\x49\x32\x01\x01\x7F\x01\x01\x3F\x40\x40\x40\x3F\x1F\x20\x40\x20\x1F\x3F\x40\x38\x40\x3F\x63\x14\x08\x14\x63\x03\x04\x78\x04\x03\x61\x51\x49\x45\x43\x7F\x41\x41\x00\x00\x02\x04\x08\x10\x20\x41\x41\x7F\x00\x00\x04\x02\x01\x02\x04\x80\x80\x80\x80\x80".substr((charcode & 0x0F) * 5, 5)
                    //         (  "P"               , "Q"               , "R"               , "S"               , "T"               , "U"               , "V"               , "W"               , "X"               , "Y"               , "Z"               , "["               , "\"               , "]"               , "^"               , "_"               )
                    case 0x60:
                        return "\x01\x02\x04\x00\x00\x20\x54\x54\x54\x78\x7F\x48\x44\x44\x38\x38\x44\x44\x28\x00\x38\x44\x44\x48\x7F\x38\x54\x54\x54\x18\x08\x7E\x09\x02\x00\x18\xA4\xA4\xA4\x7C\x7F\x08\x04\x04\x78\x00\x7D\x00\x00\x00\x80\x84\x7D\x00\x00\x7F\x10\x28\x44\x00\x41\x7F\x40\x00\x00\x7C\x04\x18\x04\x78\x7C\x08\x04\x7C\x00\x38\x44\x44\x38\x00".substr((charcode & 0x0F) * 5, 5)
                    //         (  "`"               , "a"               , "b"               , "c"               , "d"               , "e"               , "f"               ,"g"                , "h"               , "i"               , "j"               , "k"               , "l"               , "m"               , "n"               , "o"               )
                    case 0x70:
                        return "\xFC\x24\x24\x18\x00\x18\x24\x24\xFC\x00\x00\x7C\x08\x04\x00\x48\x54\x54\x24\x00\x04\x7F\x44\x00\x00\x3C\x40\x40\x7C\x00\x1C\x20\x40\x20\x1C\x3C\x40\x30\x40\x3C\x44\x28\x10\x28\x44\x1C\xA0\xA0\x7C\x00\x44\x64\x54\x4C\x44\x08\x36\x41\x00\x00\x00\x7F\x00\x00\x00\x41\x36\x08\x00\x00\x02\x01\x01\x02\x01\xFF\xFF\xFF\xFF\xFF".substr((charcode & 0x0F) * 5, 5)
                    //         (  "p"               , "q"               , "r"               , "s"               , "t"               , "u"               , "v"               ,"w"                , "x"               , "y"               , "z"               , "{"               , "|"               , "}"               , "~"               , 127               )
                    default:
                        return "" // "\xFF\xFF\xFF\xFF\xFF"
                }
            } else {
                const s = "ÄÖÜäöüß€°"
                for (let j = 0; j < s.length; j++) {
                    if (s.charCodeAt(j) == charcode)
                        return "\x7D\x0A\x09\x0A\x7D\x3D\x42\x41\x42\x3D\x3D\x40\x40\x40\x3D\x21\x54\x54\x55\x78\x39\x44\x44\x39\x00\x3D\x40\x40\x7D\x00\xFE\x09\x49\x36\x00\x14\x3E\x55\x55\x41\x02\x05\x02\x00\x00".substr(j * 5, 5)
                    //         (  "Ä"               , "Ö"               , "Ü"               , "ä"               , "ö"               , "ü"               , "ß"               , "@"               , "°"               )
                }
                return "" // "\xFF\x81\x81\x81\xFF"
            }
        }


    } // export class chr105_class

} // namespace serial // chr105.ts

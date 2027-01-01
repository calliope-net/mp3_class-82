// Gib deinen Code hier ein
namespace serial {
   export namespace chr105 {

        //% group="Zeichensatz" color="#007FFF" subcategory="Display Keypad"
        //% block="Zeichensatz" weight=9
        //% blockSetVariable=chr
        export function chr105_new() {
            return new chr105_class()
        }

    }

    export class chr105_class {

        constructor() {

        }

        //% group="Zeichensatz" color="#007FFF" subcategory="Display Keypad"
        //% block="Zeichensatz %chr %charcode %buffer %offset %length" weight=8
        //% expandableArgumentMode="toggle"
        public getchar(charcode: number, buffer: Buffer, offset: number, length: number) {
            /* if (this.i2c_connected) {
                from_page = Math.constrain(from_page, 0, this.rows - 1)
                to_page = Math.constrain(to_page, from_page, this.rows - 1)
                for (let page = from_page; page <= to_page; page++) {
                    this.write_text(page, 0, 15, "                ")   // löscht eine Zeile
                }
            } */
        }

    }

}
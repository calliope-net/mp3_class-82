
namespace serial { //advanced.ts
    export namespace advanced {
        // ========== group="Funktionen" color=#54C9C9 advanced=true

        //% blockId=serial_advanced_text blockHidden=true
        //% group="Funktionen" color=#54C9C9 advanced=true
        //% block="%s"
        export function serial_advanced_text(s: string): string { return s }

        //% group="Funktionen" color=#54C9C9 advanced=true
        //% block="// %text" weight=9
        //% text.shadow=serial_advanced_text
        export function comment(text: any): void { }


        //% group="Funktionen" color=#54C9C9 advanced=true
        //% block="Simulator" weight=8
        export function simulator() {
            return "€".charCodeAt(0) == 8364
        }

        //% group="Funktionen" color=#54C9C9 advanced=true
        //% block="%i0 zwischen %i1 und %i2" weight=6
        export function between(i0: number, i1: number, i2: number): boolean { return (i0 >= i1 && i0 <= i2) }


        //% group="Funktionen" color=#54C9C9 advanced=true
        //% block="25 LED x→0..4 %x n↑0..31 %n" weight=5
        //% x.min=0 x.max=4 n.min=0 n.max=31
        export function plot25LED(x: number, n: number) {
            if (x >= 0 && x <= 4) {// (between(x, 0, 4)) {
                if ((n & 1) == 1) { led.plot(x, 4) } else { led.unplot(x, 4) }
                n >>= 1
                if ((n & 1) == 1) { led.plot(x, 3) } else { led.unplot(x, 3) }
                n >>= 1
                if ((n & 1) == 1) { led.plot(x, 2) } else { led.unplot(x, 2) }
                n >>= 1
                if ((n & 1) == 1) { led.plot(x, 1) } else { led.unplot(x, 1) }
                n >>= 1
                if ((n & 1) == 1) { led.plot(x, 0) } else { led.unplot(x, 0) }
            }
        }


    } // export namespace advanced
} //advanced.ts

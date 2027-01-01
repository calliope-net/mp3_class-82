#include "pxt.h"
#include "MicroBitFont.h"

namespace calliopeFont {
    //%
    Buffer getCharBitmapCpp(int charCode) {
        MicroBitFont font = MicroBitFont::getSystemFont();
        const uint8_t* data = font.get((char)charCode);
        return pxt::mkBuffer(data, 5);
    }
}

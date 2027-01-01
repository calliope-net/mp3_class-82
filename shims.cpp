#include "pxt.h"

namespace __calliopeFont {
    //%
    int getCharBitsCpp(int charCode) {
        MicroBitFont font = MicroBitFont::getSystemFont();
        const uint8_t* data = font.get((char)charCode);
        
        int packed = 0;
        for (int y = 0; y < 5; y++) {
            packed |= ((data[y] & 0x1F) << (y * 5));
        }
        return packed;
    }
}

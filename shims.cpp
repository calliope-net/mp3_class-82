#include "pxt.h"
#include "MicroBitFont.h"

namespace calliopeFont {
    //%
    pxt::RefCollection* getCharBitmapCpp(int charCode) {
        MicroBitFont font = MicroBitFont::getSystemFont();
        const uint8_t* data = font.get((char)charCode);

        pxt::RefCollection* res = pxt::Array_::mk();
        for (int i = 0; i < 5; i++) {
            res->head.push(pxt::fromInt(data[i]));
        }
        return res;
    }
}

#include "pxt.h"
#include "MicroBitFont.h"

//%
RefCollection* getCharBitmapCpp(int charCode) {
    MicroBitFont font = MicroBitFont::getSystemFont();
    const uint8_t* data = font.get((char)charCode);

    RefCollection* res = Array_::mk();
    for (int i = 0; i < 5; i++) {
        res->head.push(fromInt(data[i]));
    }
    return res;
}

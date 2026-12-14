#define STB_IMAGE_WRITE_IMPLEMENTATION
#include "stb_image_write.h"
#include <direct.h>

// Note: zelda 1 rooms are 16x11
// The overworld map is 16 by 8
// We will make the top 8 rows be the under world
static const int c_roomWidth = 16;
static const int c_roomHeight = 11;
static const int c_mapWidth = 16;
static const int c_mapHeight = 16;

void CreateMapFiles()
{
    _mkdir("map");

    for (int mapy = 0; mapy < c_mapHeight; ++mapy)
    {
        for (int mapx = 0; mapx < c_mapWidth; ++mapx)
        {
            char fileName[256];
            sprintf_s(fileName, "map/room_%i_%i.txt", mapx, mapy);

            FILE* file = nullptr;
            fopen_s(&file, fileName, "wb");
            if (!file)
                continue;

            for (int tiley = 0; tiley < c_roomHeight; ++tiley)
                for (int tilex = 0; tilex < c_roomWidth; ++tilex)
                    fprintf(file, "00%c", tilex < (c_roomWidth - 1) ? ' ' : '\n');

            fclose(file);
        }
    }
}


int main(int argc, char** argv)
{
    CreateMapFiles();
    return 0;
}

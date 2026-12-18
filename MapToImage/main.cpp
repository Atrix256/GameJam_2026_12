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

static const int c_imageWidth = c_roomWidth * c_mapWidth;
static const int c_imageHeight = c_roomHeight * c_mapHeight;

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
            {
                printf("Could not open file for writing");
                return;
            }

            for (int tiley = 0; tiley < c_roomHeight; ++tiley)
                for (int tilex = 0; tilex < c_roomWidth; ++tilex)
                    fprintf(file, "00%c", tilex < (c_roomWidth - 1) ? ' ' : '\n');

            fclose(file);
        }
    }
}

int main(int argc, char** argv)
{
    // Initial creation of files
    //CreateMapFiles();

    // Init the map to zero
    unsigned char map[c_imageWidth * c_imageHeight * 4];
    memset(map, 0, c_imageWidth * c_imageHeight * 4);

    // Read the files into the map
    for (int mapy = 0; mapy < c_mapHeight; ++mapy)
    {
        for (int mapx = 0; mapx < c_mapWidth; ++mapx)
        {
            char fileName[256];
            sprintf_s(fileName, "map/room_%i_%i.txt", mapx, mapy);

            FILE* file = nullptr;
            fopen_s(&file, fileName, "rb");
            if (!file)
            {
                printf("Could not open file for reading");
                return 1;
            }

            for (int tiley = 0; tiley < c_roomHeight; ++tiley)
            {
                for (int tilex = 0; tilex < c_roomWidth; ++tilex)
                {
                    unsigned int value = 0;
                    if (!fscanf_s(file, "%x", &value) || value > 255)
                    {
                        printf("Could not read value.");
                        return 1;
                    }

                    int pixelX = mapx * c_roomWidth + tilex;
                    int pixelY = ((c_mapHeight - mapy - 1) * c_roomHeight) + tiley;

                    int pixel = pixelY * c_imageWidth + pixelX;
                    if ( pixel < 0 || pixel >= c_imageWidth * c_imageHeight)
                    {
                        int ijkl = 0;
                    }

                    map[(pixelY * c_imageWidth + pixelX) * 4 + 0] = (unsigned char)value;
                    map[(pixelY * c_imageWidth + pixelX) * 4 + 1] = 0;
                    map[(pixelY * c_imageWidth + pixelX) * 4 + 2] = 0;
                    map[(pixelY * c_imageWidth + pixelX) * 4 + 3] = 255;
                }
            }

            fclose(file);
        }
    }

    // Write map out as a single channel png
    stbi_write_png("../GigiTechnique/map.png", c_imageWidth, c_imageHeight, 4, map, 0);

    return 0;
}

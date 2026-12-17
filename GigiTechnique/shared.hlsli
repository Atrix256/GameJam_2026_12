static const uint2 c_RoomTiles = uint2(16, 11);
static const float2 c_RoomTilesF = float2(c_RoomTiles);

static const uint2 c_MapRooms = uint2(16, 16);
static const float2 c_MapRoomsF = float2(c_MapRooms);

static const float c_pi = 3.14159265359f;

static const float c_phi = 1.6180339887f; // golden ratio

static const float c_raySkin = 0.01f;

// keys
static const float KEY_SPACE = 32;
static const float KEY_LEFT  = 37;
static const float KEY_UP    = 38;
static const float KEY_RIGHT = 39;
static const float KEY_DOWN  = 40;

static const float KEY_A     = 65;
static const float KEY_D     = 68;
static const float KEY_S     = 83;
static const float KEY_W     = 87;

// Gameplay Settings
static const float c_playerAccel           = 10.0f; // Acceleration, in tiles
static const float c_playerDecel           = 0.9f;  // A friction percentage
static const float c_playerMaxSpeed        = 7.0f;  // In tiles per second
static const float c_playerRadiusRender    = 0.5f;  // In tiles
static const float c_playerRadiusCollision = 0.2f;  // In tiles
static const float c_playerBounce          = 0.5f;  // Bounce off obstacles velocity percentage
static const float c_playerShootDelay      = 0.3f;  // The time between the player being able to shoot, in seconds, when the mouse button is held down. Else it's as fast as the player can click
static const float c_playerShotLifetime    = 2.0f;  // In seconds, how long a player shot bullet lives
static const float c_playerShotSpeed       = 15.0f; // In tiles per second
static const uint  c_playerMaxHP           = 6;
static const float c_playerInvulnTimer     = 1.0f;  // In seconds

static const float c_bulletRadiusRender    = 0.2f; // In tiles
static const float c_bulletRadiusCollision = c_bulletRadiusRender / 4.0f; // In tiles
static const float c_bulletBounce          = 1.0f;  // Bounce off obstacles velocity percentage

static const float c_enemyRadiusRender     = 0.5f; // In tiles
static const float c_enemyRadiusCollision  = 0.3f; // In tiles

static const float c_ufoSpeed              = 5.0f; // In tiles per second
static const float c_ufoRotationSpeed      = 1.0f; // Radians per second.

static const float c_ufoShootRate          = 1.0f; // How many times a second
static const float c_ufoShotLifetime       = 2.0f;  // In seconds, how long a ufo shot bullet lives
static const float c_ufoShotSpeed          = 5.0f; // In tiles per second

// Other

static const float c_terrainCircleRadius = 0.45f;
static const float c_terrainSquareRadius = 0.5f;

static const int2 c_minimapPos = int2(20, 10);
static const int2 c_minimapSize = int2(128, 64);
static const int2 c_minimapTileModulus = int2(c_MapRooms.x, c_MapRooms.y / 2);
static const float4 c_minimapColor = float4(0.4f, 0.4f, 0.4f, 0.75f);

static const int2 c_healthBarSize = int2(256, 32);
static const int2 c_healthBarPos = int2(1024 - c_healthBarSize.x - 20, 10);

static const float c_teleportTileDist = 0.1f; // In tiles, if the player gets this close to the center of the tile vertically, they teleport
static const float c_collectGunDist = 0.3f;   // In tiles, how close the player has to be to collect the gun

static const float c_backgroundScrollRate = 0.04f; // In UVs per second

float DegreesToRadians(float deg)
{
	return deg * c_pi / 180.0f;
}

float3 LinearToSRGB(float3 linearCol)
{
	float3 sRGBLo = linearCol * 12.92;
	float3 sRGBHi = (pow(abs(linearCol), float3(1.0 / 2.4, 1.0 / 2.4, 1.0 / 2.4)) * 1.055) - 0.055;
	float3 sRGB;
	sRGB.r = linearCol.r <= 0.0031308 ? sRGBLo.r : sRGBHi.r;
	sRGB.g = linearCol.g <= 0.0031308 ? sRGBLo.g : sRGBHi.g;
	sRGB.b = linearCol.b <= 0.0031308 ? sRGBLo.b : sRGBHi.b;
	return sRGB;
}

float3 SRGBToLinear(in float3 sRGBCol)
{
	float3 linearRGBLo = sRGBCol / 12.92;
	float3 linearRGBHi = pow((sRGBCol + 0.055) / 1.055, float3(2.4, 2.4, 2.4));
	float3 linearRGB;
	linearRGB.r = sRGBCol.r <= 0.04045 ? linearRGBLo.r : linearRGBHi.r;
	linearRGB.g = sRGBCol.g <= 0.04045 ? linearRGBLo.g : linearRGBHi.g;
	linearRGB.b = sRGBCol.b <= 0.04045 ? linearRGBLo.b : linearRGBHi.b;
	return linearRGB;
}

struct TileIntersectionType
{
	static const int none = 0;
	static const int lower_right = 1;
	static const int lower_left = 2;
	static const int upper_left = 3;
	static const int upper_right = 4;
	static const int square = 5;
	static const int circle = 6;
	static const int teleport_tile = 7;
	static const int collect_gun = 8;
};

struct MonsterType
{
	static const int none = 0;
	static const int ufo = 1;
};

struct MapTileInfo
{
	uint imageID;
	float rotation;
	float4 tint;
	uint intersectionType;
	uint spawnMonsterType;
};

void GetMapTileInfo(in uint mapValue, in uint hasLaser, out MapTileInfo tileInfo)
{
	tileInfo.imageID = 0;
	tileInfo.rotation = 0.0f;
	tileInfo.tint = float4(1.0f, 1.0f, 1.0f, 1.0f);
	tileInfo.intersectionType = TileIntersectionType::none;
	tileInfo.spawnMonsterType = MonsterType::none;

	switch(mapValue)
	{
		// empty space, don't do anything
		case 0: tileInfo.imageID = 26; tileInfo.tint = float4(0.0f, 0.0f, 0.0f, 0.0f); break;

		// Brown cave images
		case 1: tileInfo.imageID =  1; tileInfo.intersectionType = TileIntersectionType::square; break; // Solid
		case 2: tileInfo.imageID =  0; tileInfo.intersectionType = TileIntersectionType::lower_right; tileInfo.rotation = DegreesToRadians(270.0f); break;  // diagonal - lower right
		case 3: tileInfo.imageID =  0; tileInfo.intersectionType = TileIntersectionType::lower_left ; tileInfo.rotation = DegreesToRadians(180.0f); break;  // diagonal - lower left
		case 4: tileInfo.imageID =  0; tileInfo.intersectionType = TileIntersectionType::upper_left ; tileInfo.rotation = DegreesToRadians( 90.0f); break;  // diagonal - upper left
		case 5: tileInfo.imageID =  0; tileInfo.intersectionType = TileIntersectionType::upper_right; tileInfo.rotation = DegreesToRadians(  0.0f); break;  // diagonal - upper right
		case 7: tileInfo.imageID = 14; tileInfo.intersectionType = TileIntersectionType::circle; break;

		// Black cave entrance doorway
		case 6: tileInfo.imageID = 26; tileInfo.tint = float4(0.0f, 0.0f, 0.0f, 1.0f); tileInfo.intersectionType = TileIntersectionType::teleport_tile; break;
		// Back cave background
		case 8: tileInfo.imageID = 26; tileInfo.tint = float4(0.0f, 0.0f, 0.0f, 1.0f); tileInfo.intersectionType = TileIntersectionType::none; break;

		// Collectible laser gun
		case 9:
		{
			if (!hasLaser)
			{
				tileInfo.imageID = 27;
				tileInfo.intersectionType = TileIntersectionType::collect_gun;
			}
			else
			{
				tileInfo.imageID = 26;
				tileInfo.tint = float4(0.0f, 0.0f, 0.0f, 1.0f);
				tileInfo.intersectionType = TileIntersectionType::none;
			}
			break;
		}

		// UFO monster
		case 10: tileInfo.spawnMonsterType = MonsterType::ufo; tileInfo.imageID = 26; tileInfo.tint = float4(0.0f, 0.0f, 0.0f, 0.0f); break;

		// Unknown tile: make it magenta
		default: tileInfo.imageID = 26; tileInfo.tint = float4(1.0f, 0.0f, 1.0f, 1.0f); break;
	}
}

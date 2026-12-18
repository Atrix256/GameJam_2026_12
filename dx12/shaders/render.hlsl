// Unnamed technique, shader Render


struct Struct_GameState
{
    uint2 TileXY;
    uint HasLaser;
    uint RNGSeed;
    float2 PosXY;
    float2 Velocity;
    float Rotation;
    float Time;
    float ShotTimer;
    uint HP;
    float InvulnTimer;
    uint ShowingDialog;
    float2 Pad1;
};

struct Struct_Bullet
{
    float2 Pos;
    float2 Velocity;
    float Lifetime;
    uint State;
    float2 Pad1;
};

struct Struct_Enemy
{
    uint Type;
    float2 Pos;
    uint State;
    float StateTimer;
    uint RNGSeed;
    float Rotation;
    uint HP;
    uint MaxHP;
    float3 Pad1;
};

struct Struct__Render_0CB
{
    float BulletBounce;
    float BulletRadiusCollision;
    float BulletRadiusRender;
    float EnemyRadiusCollision;
    float EnemyRadiusRender;
    uint MaxBullets;
    uint MaxEnemies;
    float PlayerAccel;
    float PlayerBounce;
    float PlayerDecel;
    float PlayerInvulnTimer;
    uint PlayerMaxHP;
    float PlayerMaxSpeed;
    float PlayerRadiusCollision;
    float PlayerRadiusRender;
    float PlayerShootDelay;
    float PlayerShotLifetime;
    float PlayerShotSpeed;
    uint2 RenderSize;
    float UFORotationSpeed;
    float UFOShootRate;
    float UFOShotLifetime;
    float UFOShotSpeed;
    float UFOSpeed;
    float3 _padding0;
};

SamplerState linearClampSampler : register(s0);
SamplerState linearWrapSampler : register(s1);
RWTexture2D<float4> color : register(u0);
StructuredBuffer<Struct_GameState> gameState : register(t0);
StructuredBuffer<Struct_Bullet> Bullets : register(t1);
StructuredBuffer<Struct_Enemy> Enemies : register(t2);
Texture2D<float4> _loadedTexture_0 : register(t3);
Texture2DArray<float4> _loadedTexture_1 : register(t4);
Texture2D<float4> _loadedTexture_2 : register(t5);
Texture2D<float4> _loadedTexture_3 : register(t6);
Texture2D<float4> _loadedTexture_4 : register(t7);
Texture2D<float4> _loadedTexture_5 : register(t8);
Texture2D<float4> _loadedTexture_6 : register(t9);
ConstantBuffer<Struct__Render_0CB> _Render_0CB : register(b0);

#line 2


static const uint2 c_RoomTiles = uint2(16, 11);
static const float2 c_RoomTilesF = float2(c_RoomTiles);

static const uint2 c_MapRooms = uint2(16, 16);
static const float2 c_MapRoomsF = float2(c_MapRooms);

static const float c_pi = 3.14159265359f;

static const float c_phi = 1.6180339887f; // golden ratio

static const float c_raySkin = 0.01f;

// keys
static const uint KEY_SPACE = 32;
static const uint KEY_LEFT  = 37;
static const uint KEY_UP    = 38;
static const uint KEY_RIGHT = 39;
static const uint KEY_DOWN  = 40;

static const uint KEY_A     = 65;
static const uint KEY_D     = 68;
static const uint KEY_S     = 83;
static const uint KEY_W     = 87;

// Gameplay Settings
static const float c_playerAccel           = _Render_0CB.PlayerAccel;
static const float c_playerDecel           = _Render_0CB.PlayerDecel;
static const float c_playerMaxSpeed        = _Render_0CB.PlayerMaxSpeed;
static const float c_playerRadiusRender    = _Render_0CB.PlayerRadiusRender;
static const float c_playerRadiusCollision = _Render_0CB.PlayerRadiusCollision;
static const float c_playerBounce          = _Render_0CB.PlayerBounce;
static const float c_playerShootDelay      = _Render_0CB.PlayerShootDelay;
static const float c_playerShotLifetime    = _Render_0CB.PlayerShotLifetime;
static const float c_playerShotSpeed       = _Render_0CB.PlayerShotSpeed;
static const uint  c_playerMaxHP           = _Render_0CB.PlayerMaxHP;
static const float c_playerInvulnTimer     = _Render_0CB.PlayerInvulnTimer;

static const float c_bulletRadiusRender    = _Render_0CB.BulletRadiusRender;
static const float c_bulletRadiusCollision = _Render_0CB.BulletRadiusCollision;
static const float c_bulletBounce          = _Render_0CB.BulletBounce;

static const float c_enemyRadiusRender     = _Render_0CB.EnemyRadiusRender;
static const float c_enemyRadiusCollision  = _Render_0CB.EnemyRadiusCollision;

static const float c_ufoSpeed              = _Render_0CB.UFOSpeed;
static const float c_ufoRotationSpeed      = _Render_0CB.UFORotationSpeed;

static const float c_ufoShootRate          = _Render_0CB.UFOShootRate;
static const float c_ufoShotLifetime       = _Render_0CB.UFOShotLifetime;
static const float c_ufoShotSpeed          = _Render_0CB.UFOShotSpeed;

// Other

static const float c_terrainCircleRadius = 0.45f;
static const float c_terrainSquareRadius = 0.5f;

static const int2 c_minimapPos = int2(20, 10);
static const int2 c_minimapSize = int2(128, 64);
static const int2 c_minimapTileModulus = int2(c_MapRooms.x, c_MapRooms.y / 2);
static const float4 c_minimapColor = float4(0.4f, 0.4f, 0.4f, 0.75f);

static const int2 c_healthBarSize = int2(256, 32);
static const int2 c_healthBarPos = int2(_Render_0CB.RenderSize.x - c_healthBarSize.x - 20, 10);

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
	static const int collect_key = 9;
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
			if (hasLaser == 0)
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
		case 0xA: tileInfo.spawnMonsterType = MonsterType::ufo; tileInfo.imageID = 26; tileInfo.tint = float4(0.0f, 0.0f, 0.0f, 0.0f); break;

		// Metal images
		case 0xB : tileInfo.imageID =  5; tileInfo.intersectionType = TileIntersectionType::square; break; // Solid
		case 0xC : tileInfo.imageID = 18; tileInfo.intersectionType = TileIntersectionType::lower_right; tileInfo.rotation = DegreesToRadians(270.0f); break;  // diagonal - lower right
		case 0xD : tileInfo.imageID = 18; tileInfo.intersectionType = TileIntersectionType::lower_left ; tileInfo.rotation = DegreesToRadians(180.0f); break;  // diagonal - lower left
		case 0xE : tileInfo.imageID = 18; tileInfo.intersectionType = TileIntersectionType::upper_left ; tileInfo.rotation = DegreesToRadians( 90.0f); break;  // diagonal - upper left
		case 0xF : tileInfo.imageID = 18; tileInfo.intersectionType = TileIntersectionType::upper_right; tileInfo.rotation = DegreesToRadians(  0.0f); break;  // diagonal - upper right
		case 0x10: tileInfo.imageID = 13; tileInfo.intersectionType = TileIntersectionType::circle; break;

		// Road closed
		case 0x11 : tileInfo.imageID = 29; tileInfo.intersectionType = TileIntersectionType::square; break; // Solid

		// Collect Key
		case 0x12:
		{
			tileInfo.imageID = 30;
			tileInfo.intersectionType = TileIntersectionType::collect_key;
			break;
		}

		// Unknown tile: make it magenta
		default: tileInfo.imageID = 26; tileInfo.tint = float4(1.0f, 0.0f, 1.0f, 1.0f); break;
	}
}


float2 RotateUV(float2 uv, float theta)
{
	uv = uv - 0.5f;
	float cosTheta = cos(theta);
	float sinTheta = sin(theta);

	return float2(
		uv.x * cosTheta - uv.y * sinTheta,
		uv.x * sinTheta + uv.y * cosTheta
	) + 0.5f;
}

float3 DrawBackground(float2 uv, float time)
{
	// Scroll over time
	uv += time * c_backgroundScrollRate;

	// Use a triangle wave to make the uv use mirror mode sampling
	uv = abs(((uv * 0.5f) % 1.0f) - 0.5f) + 0.5f;

	float2 uvx = uv + float2(1.0f, 0.0f) / float2( _Render_0CB.RenderSize);
	float2 uvy = uv + float2(0.0f, 1.0f) / float2( _Render_0CB.RenderSize);
	return _loadedTexture_0.SampleGrad(linearWrapSampler, uv, uvx-uv, uvy-uv).rgb;
}

float3 DrawRoomTile(uint mapValue, float2 uv, float3 lastColor, Struct_GameState gs)
{
	MapTileInfo tileInfo;
	GetMapTileInfo(mapValue, gs.HasLaser, tileInfo);

	float2 uvx = uv + float2(c_RoomTilesF.x, 0.0f) / float2( _Render_0CB.RenderSize);
	float2 uvy = uv + float2(0.0f, c_RoomTilesF.y) / float2( _Render_0CB.RenderSize);

	uv = RotateUV(uv, tileInfo.rotation);
	uvx = RotateUV(uvx, tileInfo.rotation);
	uvy = RotateUV(uvy, tileInfo.rotation);

	float4 texel = _loadedTexture_1.SampleGrad(linearClampSampler, float3(uv, tileInfo.imageID), uvx-uv, uvy-uv) * tileInfo.tint;

	return lerp(lastColor, texel.rgb, texel.a);
}

float3 DrawPlayer(float2 pxTile, Struct_GameState gs, float3 lastColor)
{
	float2 uv = ((gs.PosXY - pxTile) / c_playerRadiusRender) + 0.5f;

	float2 uvx = uv + float2(1.0f, 0.0f) / float2( _Render_0CB.RenderSize);
	float2 uvy = uv + float2(0.0f, 1.0f) / float2( _Render_0CB.RenderSize);

	uv = RotateUV(uv, gs.Rotation);
	uvx = RotateUV(uvx, gs.Rotation);
	uvy = RotateUV(uvy, gs.Rotation);

	if (all(uv == saturate(uv)))
	{
		float hpPercent = float(gs.HP) / float(c_playerMaxHP);
		float4 tint = float4(1.0f, hpPercent, hpPercent, 1.0f);

		if (gs.InvulnTimer > 0.0f)
			tint.a = (sin(gs.InvulnTimer * 2.0f * c_pi * 4.0f) * 0.5f + 0.5f) * 0.5f + 0.25f;

		float4 texel = _loadedTexture_2.SampleGrad(linearClampSampler, uv, uvx-uv, uvy-uv);
		return lerp(lastColor, texel.rgb * tint.rgb, texel.a * tint.a);
	}

	return lastColor;
}

float3 DrawMinimap(uint2 px, uint2 roomTile, in float3 texel)
{
	int2 relpx = int2(px) - c_minimapPos;
	if (any(relpx < 0) || any(relpx >= c_minimapSize))
		return texel;

	texel = lerp(texel, float3(c_minimapColor.rgb), c_minimapColor.a);

	uint2 pxTile = floor(float2(relpx) * c_minimapTileModulus / float2(c_minimapSize));
	pxTile = pxTile % c_minimapTileModulus;
	pxTile.y = c_minimapTileModulus.y - pxTile.y - 1;

	if (all(pxTile == (roomTile % c_minimapTileModulus)))
		texel = float3(0.0f, 1.0f, 0.0f);

	return texel;
}

float3 DrawHealthbar(uint2 px, Struct_GameState gs, in float3 texel)
{
	int2 relpx = int2(px) - c_healthBarPos;
	if (any(relpx < 0) || any(relpx >= c_healthBarSize))
		return texel;

	texel = lerp(texel, float3(c_minimapColor.rgb), c_minimapColor.a);
	float hpPercent = float(gs.HP) / float(c_playerMaxHP);

	float xPercent = float(relpx.x) / float(c_healthBarSize.x);
	if (xPercent < hpPercent)
		texel = float3(1.0f, 0.0f, 0.0f);

	return texel;
}

float3 DrawDialog(uint2 px, Struct_GameState gs, in float3 texel)
{
	if (gs.ShowingDialog == 0)
		return texel;

	texel = lerp(texel, float3(0.0f, 0.0f, 0.0f), 0.75f);

	float2 screenUV = float2(px) / float2(_Render_0CB.RenderSize);

	uint2 imageSize = uint2(100, 100);
	
	if (gs.ShowingDialog == 1)
		_loadedTexture_3.GetDimensions(imageSize.x, imageSize.y);
	else if (gs.ShowingDialog == 2)
		_loadedTexture_4.GetDimensions(imageSize.x, imageSize.y);

	int2 dialogPos = (int2(_Render_0CB.RenderSize) - int2(imageSize)) / 2;
	int2 relpx = int2(px) - dialogPos;

	if (any(relpx < 0) || any(relpx >= imageSize))
		return texel;

	float2 uv = float2(relpx) / float2(imageSize);
	float2 uvx = uv + float2(1.0f, 0.0f) / float2( _Render_0CB.RenderSize);
	float2 uvy = uv + float2(0.0f, 1.0f) / float2( _Render_0CB.RenderSize);

	float4 texPxColor = float4(0.0f, 0.0f, 0.0f, 1.0f);

	if (gs.ShowingDialog == 1)
		texPxColor = _loadedTexture_3.SampleGrad(linearClampSampler, uv, uvx-uv, uvy-uv);
	else if (gs.ShowingDialog == 2)
		texPxColor = _loadedTexture_4.SampleGrad(linearClampSampler, uv, uvx-uv, uvy-uv);

	return lerp(texel, texPxColor.rgb, texPxColor.a);
}

float3 DrawBullets(float2 pxTile, float3 texel)
{
	for (uint i = 0; i < _Render_0CB.MaxBullets; ++i)
	{
		if (Bullets[i].State == 0)
			continue;

		float4 tint = (Bullets[i].State == 1) ? float4(1.0f, 1.0f, 0.0f, 1.0f) : float4(1.0f, 0.0f, 0.0f, 1.0f);

		float2 uv = ((Bullets[i].Pos - pxTile) / c_bulletRadiusRender) + 0.5f;
		float2 uvx = uv + float2(1.0f, 0.0f) / float2( _Render_0CB.RenderSize);
		float2 uvy = uv + float2(0.0f, 1.0f) / float2( _Render_0CB.RenderSize);

		if (all(uv == saturate(uv)))
		{
			float4 bulletColor = _loadedTexture_1.SampleGrad(linearClampSampler, float3(uv, 28), uvx-uv, uvy-uv) * tint;

			texel = lerp(texel, bulletColor.rgb, bulletColor.a);
		}
	}

	return texel;
}

float3 DrawEnemies(float2 pxTile, float3 texel)
{
	for (uint i = 0; i < _Render_0CB.MaxEnemies; ++i)
	{
		if (Enemies[i].Type == 0)
			continue;

		float2 uv = ((Enemies[i].Pos - pxTile) / c_enemyRadiusRender) + 0.5f;
		float2 uvx = uv + float2(1.0f, 0.0f) / float2( _Render_0CB.RenderSize);
		float2 uvy = uv + float2(0.0f, 1.0f) / float2( _Render_0CB.RenderSize);

		uv = RotateUV(uv, Enemies[i].Rotation);
		uvx = RotateUV(uvx, Enemies[i].Rotation);
		uvy = RotateUV(uvy, Enemies[i].Rotation);

		switch(Enemies[i].Type)
		{
			case MonsterType::ufo:
			{
				if (all(uv == saturate(uv)))
				{
					float hpPercent = float(Enemies[i].HP) / float(Enemies[i].MaxHP);

					float3 tint = float3(1.0f, hpPercent, hpPercent);

					float4 enemyColor = _loadedTexture_5.SampleGrad(linearClampSampler, uv, uvx-uv, uvy-uv);
					texel = lerp(texel, enemyColor.rgb*tint, enemyColor.a);
				}
				break;
			}
		}
	}

	return texel;
}

[numthreads(8, 8, 1)]
#line 398
void mainRender(uint3 DTid : SV_DispatchThreadID)
{
	// Get the game state
	Struct_GameState gs = gameState[0];

	uint2 px = DTid.xy;
	float2 screenUV = float2(px) / float2(_Render_0CB.RenderSize);

	// Calculate the screen tile, and the UV coordinate within that screen tile
	float2 tilexyF = float2(px) * c_RoomTilesF / float2(_Render_0CB.RenderSize);
	float2 tileuv = frac(tilexyF);
	float2 tilexy = floor(tilexyF);

	// Get the map value of this tile
	uint2 tileCoord = gs.TileXY;
	tileCoord.y = c_MapRooms.y - tileCoord.y - 1;
	uint2 mapPixelStart = tileCoord * c_RoomTiles;

	uint mapValue = (uint)(_loadedTexture_6[mapPixelStart + uint2(tilexy)]*255.0f).r;

	// Draw the background
	float3 texel = DrawBackground(screenUV, gs.Time);

	// Draw the room pixels
	texel = DrawRoomTile(mapValue, tileuv, texel, gs);

	// Draw the enemies
	texel = DrawEnemies(tilexyF, texel);

	// Draw the player
	texel = DrawPlayer(tilexyF, gs, texel);

	// Draw the bullets
	texel = DrawBullets(tilexyF, texel);

	// Draw the minimap
	texel = DrawMinimap(px, gs.TileXY, texel);

	// Draw the heath bar
	texel = DrawHealthbar(px, gs, texel);

	// Apply a health based vignette
	{
		float hpPercent = pow(saturate(float(gs.HP) / float(c_playerMaxHP)), 1.0f / 4.0f);
		float distFromCenter = saturate(length(screenUV * 2.0f - 1.0f));
		texel.rgb = lerp(texel.rgb, float3(1.0f, 0.0f, 0.0f), pow(distFromCenter, 2.0f) * 0.5f * (1.0f - hpPercent));
	}

	// Draw dialogs
	texel = DrawDialog(px, gs, texel);

	color[px] = float4(LinearToSRGB(texel), 1.0f);
	//Debug[px] = float4(_loadedTexture_6[mapPixelStart + uint2(tilexy)]*255.0f);
}

/*
Shader Resources:
	Texture color (as UAV)
	Buffer gameState (as SRV)
	Buffer Bullets (as SRV)
	Buffer Enemies (as SRV)
Shader Samplers:
	linearClampSampler filter: MinMagMipLinear addressmode: Clamp
	linearWrapSampler filter: MinMagMipLinear addressmode: Wrap
*/

#include "PCG.hlsli"

// Unnamed technique, shader Simulate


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

struct Struct__Simulate_0CB
{
    float BulletBounce;
    float BulletRadiusCollision;
    float BulletRadiusRender;
    float EnemyRadiusCollision;
    float EnemyRadiusRender;
    uint FrameIndex;
    uint MaxBullets;
    uint MaxEnemies;
    float4 MouseState;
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
    float _padding0;
    uint2 RenderSize;
    float UFORotationSpeed;
    float UFOShootRate;
    float UFOShotLifetime;
    float UFOShotSpeed;
    float UFOSpeed;
    uint UnstickDown;
    uint UnstickLeft;
    uint UnstickRight;
    uint UnstickUp;
    float iTimeDelta;
};

RWStructuredBuffer<Struct_GameState> gameState : register(u0);
StructuredBuffer<uint> Keys : register(t0);
RWStructuredBuffer<Struct_Bullet> Bullets : register(u1);
RWStructuredBuffer<Struct_Enemy> Enemies : register(u2);
Texture2D<float4> _loadedTexture_6 : register(t1);
ConstantBuffer<Struct__Simulate_0CB> _Simulate_0CB : register(b0);

#line 4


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
static const float c_playerAccel           = _Simulate_0CB.PlayerAccel;
static const float c_playerDecel           = _Simulate_0CB.PlayerDecel;
static const float c_playerMaxSpeed        = _Simulate_0CB.PlayerMaxSpeed;
static const float c_playerRadiusRender    = _Simulate_0CB.PlayerRadiusRender;
static const float c_playerRadiusCollision = _Simulate_0CB.PlayerRadiusCollision;
static const float c_playerBounce          = _Simulate_0CB.PlayerBounce;
static const float c_playerShootDelay      = _Simulate_0CB.PlayerShootDelay;
static const float c_playerShotLifetime    = _Simulate_0CB.PlayerShotLifetime;
static const float c_playerShotSpeed       = _Simulate_0CB.PlayerShotSpeed;
static const uint  c_playerMaxHP           = _Simulate_0CB.PlayerMaxHP;
static const float c_playerInvulnTimer     = _Simulate_0CB.PlayerInvulnTimer;

static const float c_bulletRadiusRender    = _Simulate_0CB.BulletRadiusRender;
static const float c_bulletRadiusCollision = _Simulate_0CB.BulletRadiusCollision;
static const float c_bulletBounce          = _Simulate_0CB.BulletBounce;

static const float c_enemyRadiusRender     = _Simulate_0CB.EnemyRadiusRender;
static const float c_enemyRadiusCollision  = _Simulate_0CB.EnemyRadiusCollision;

static const float c_ufoSpeed              = _Simulate_0CB.UFOSpeed;
static const float c_ufoRotationSpeed      = _Simulate_0CB.UFORotationSpeed;

static const float c_ufoShootRate          = _Simulate_0CB.UFOShootRate;
static const float c_ufoShotLifetime       = _Simulate_0CB.UFOShotLifetime;
static const float c_ufoShotSpeed          = _Simulate_0CB.UFOShotSpeed;

// Other

static const float c_terrainCircleRadius = 0.45f;
static const float c_terrainSquareRadius = 0.5f;

static const int2 c_minimapPos = int2(20, 10);
static const int2 c_minimapSize = int2(128, 64);
static const int2 c_minimapTileModulus = int2(c_MapRooms.x, c_MapRooms.y / 2);
static const float4 c_minimapColor = float4(0.4f, 0.4f, 0.4f, 0.75f);

static const int2 c_healthBarSize = int2(256, 32);
static const int2 c_healthBarPos = int2(_Simulate_0CB.RenderSize.x - c_healthBarSize.x - 20, 10);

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


bool KeyPressed(uint key)
{
	return Keys[key] != 0;
}

void ClearBullets()
{
	// Set the bullets to inactive state
	for (uint i = 0; i < _Simulate_0CB.MaxBullets; ++i)
	{
		Bullets[i].State = 0;
	}
}

void SpawnEnemies(inout Struct_GameState gs)
{
	// First set the enemies to type none
	for (uint i = 0; i < _Simulate_0CB.MaxEnemies; ++i)
		Enemies[i].Type = 0;

	// Loop through the room tiles and spawn any enemies that we are supposed to spawn
	uint2 tileCoord = gs.TileXY;
	tileCoord.y = c_MapRooms.y - tileCoord.y - 1;
	uint2 mapPixelStart = tileCoord * c_RoomTiles;

	uint nextEnemyIndex = 0;
	for (int iy = 0; iy < c_RoomTiles.y; ++iy)
	{
		for (int ix = 0; ix < c_RoomTiles.x; ++ix)
		{
			// Get the info about this tile
			uint mapValue = (uint)(_loadedTexture_6[mapPixelStart + uint2(ix, iy)]*255.0f).r;
			MapTileInfo tileInfo;
			GetMapTileInfo(mapValue, gs.HasLaser, tileInfo);

			// Spawn a monster if we should
			if (tileInfo.spawnMonsterType == MonsterType::none)
				continue;

			Enemies[nextEnemyIndex].Type = tileInfo.spawnMonsterType;
			Enemies[nextEnemyIndex].Pos = float2(ix, iy) + 0.5f;
			Enemies[nextEnemyIndex].State = 0;
			Enemies[nextEnemyIndex].StateTimer = -1.0f;
			Enemies[nextEnemyIndex].RNGSeed = HashPCG(gs.RNGSeed);
			Enemies[nextEnemyIndex].Rotation = 0.0f;
			Enemies[nextEnemyIndex].HP = 1;
			Enemies[nextEnemyIndex].MaxHP = 1;

			nextEnemyIndex++;
		}
	}
}

void OnNewRoomEntered(inout Struct_GameState gs)
{
	ClearBullets();
	SpawnEnemies(gs);
}

void OnPlayerHit(inout Struct_GameState gs)
{
	if (gs.InvulnTimer > 0.0f)
		return;

	if (gs.HP > 0)
		gs.HP--;

	gs.InvulnTimer = c_playerInvulnTimer;
}

void Initialize(inout Struct_GameState gs)
{
	gs.TileXY = uint2(7, 0);
	gs.HasLaser = 0;
	gs.PosXY = c_RoomTilesF / 2.0f;
	gs.Velocity = float2(0.0f, 0.0f);
	gs.Rotation = 0.0f;
	gs.Time = 0.0f;
	gs.ShotTimer = 0.0f;
	gs.RNGSeed = HashInit(uint3(0xcafe, 0xbeef, 0x1337));
	gs.HP = c_playerMaxHP;
	gs.InvulnTimer = 0.0f;
	gs.ShowingDialog = 1;
	OnNewRoomEntered(gs);
}

// if p and radius is in tiles, returns the minxy and maxxy of the tiles this circle overlaps with
int4 TileAABB(in float2 p, in float radius)
{
	return int4(
		(int2)floor(p - radius.xx),
		(int2)ceil(p + radius.xx)
	);
}

// makes an AABB that contains the two provided AABBs
int4 combineAABB(in int4 a, in int4 b)
{
	return int4(
		min(a.x, b.x),
		min(a.y, b.y),
		max(a.z, b.z),
		max(a.w, b.w)
	);
}
// Assumes rayDir is normalized
bool RayVsDisk(in float2 rayOrig, in float2 rayDir, in float2 circleOrig, in float circleRadius, out float hitT, out float2 hitNormal, out float hitPenetration)
{
	hitT = 0.0f;
	hitNormal = float2(0.0f, 0.0f);
	hitPenetration = 0.0f;

	float2 L = rayOrig - circleOrig;

	// Calculate a,b,c of quadratic polynomial
	float a = 1.0f; //dot(rayDir, rayDir);
	float b = 2.0f * dot(rayDir, L);
	float c = dot(L, L) - circleRadius * circleRadius;

	// if the ray starts in the circle, return a penetrating hit
	if (c <= 0.0f)
	{
		hitT = 0.0f;
		hitNormal = normalize(L);
		hitPenetration = circleRadius - length(L);
		return true;
	}

	// Check for a ray miss
	float discr = b*b - 4.0f * a *c;
	if (discr < 0.0f)
		return false;

	// calculate the two hit locations
	float sqrtDiscr = sqrt(discr);
	float ret1 = (-b - sqrtDiscr) / (2.0f * a);
	float ret2 = (-b + sqrtDiscr) / (2.0f * a);

	// If they are both negative, it's a ray miss
	if (ret1 < 0.0f && ret2 < 0.0f)
		return false;

	hitT = (ret1 >= 0.0f) ? ret1 : ret2;
	hitNormal = normalize((rayOrig + rayDir * hitT) - circleOrig);
	hitPenetration = 0.0f;
	return true;
}

// Assumes rayDir is normalized
// squareRadius is a half width/height
bool RayVsSquare(in float2 rayOrig, in float2 rayDir, in float2 squareOrig, in float squareRadius, out float hitT, out float2 hitNormal, out float hitPenetration)
{
	hitT = 0.0f;
	hitNormal = float2(0.0f, 0.0f);
	hitPenetration = 0.0f;

	// If the ray starts in the square, return a penetrating intersection
	float2 rayOrigRel = rayOrig - squareOrig;
	if (all(clamp(rayOrigRel, -squareRadius, squareRadius) == rayOrigRel))
	{
		hitT = 0.0f;

		float2 depth = squareRadius - abs(rayOrigRel);
		if (depth.x < depth.y)
		{
			hitNormal = float2(rayOrigRel.x < 0.0f ? -1.0f : 1.0f, 0.0f);
			hitPenetration = depth.x;
		}
		else
		{
			hitNormal = float2(0.0f, rayOrigRel.y < 0.0f ? -1.0f : 1.0f);
			hitPenetration = depth.y;
		}

		return true;
	}

	// Find if / where the ray hits the square
	float2 t1 = (-squareRadius - rayOrigRel) / rayDir;
	float2 t2 = ( squareRadius - rayOrigRel) / rayDir;

	float2 tEnter = min(t1, t2);
	float2 tExit  = max(t1, t2);

	float tNear = max(tEnter.x, tEnter.y);
	float tFar  = min(tExit.x, tExit.y);

	// detect a miss
	// (also a miss if the whole intersection interval is behind the ray origin, i.e. we are moving away from the square)
	if (tNear > tFar || tFar < 0.0f)
		return false;

	hitT = max(tNear, 0.0f);

	// The face hit is on whichever axis we entered last. The normal opposes the ray direction on that axis.
	if (tEnter.x > tEnter.y)
		hitNormal = float2(rayDir.x < 0.0f ? 1.0f : -1.0f, 0.0f);
	else
		hitNormal = float2(0.0f, rayDir.y < 0.0f ? 1.0f : -1.0f);

	hitPenetration = 0.0f;

	return true;
}

// Assumes rayDir is normalized, and segNormal is normalized
// Segment end caps are handled by the caller
bool RayVsOffsetSegment(in float2 rayOrig, in float2 rayDir, in float2 segA, in float2 segB, in float2 segNormal, in float offset, in bool allowBehind, out float hitT, out float2 hitNormal, out float hitPenetration)
{
	hitT = 0.0f;
	hitNormal = float2(0.0f, 0.0f);
	hitPenetration = 0.0f;

	float2 segDelta = segB - segA;
	float segLen = length(segDelta);
	float2 segDir = segDelta / segLen;

	float2 rel = rayOrig - segA;
	float dist = dot(rel, segNormal);   // signed distance from the segment's line. positive is the open side
	float along = dot(rel, segDir);     // position along the segment

	// if the ray starts inside, return a penetrating hit
	if (dist < offset)
	{
		if ((dist < 0.0f && !allowBehind) || along < 0.0f || along > segLen)
			return false;

		hitT = 0.0f;
		hitNormal = segNormal;
		hitPenetration = offset - dist;
		return true;
	}

	// Ray must be heading toward the line
	float denom = dot(rayDir, segNormal);
	if (denom >= 0.0f)
		return false;

	// Time to reach the offset line, and where along the segment that lands
	float t = (offset - dist) / denom;
	float hitAlong = along + t * dot(rayDir, segDir);
	if (hitAlong < 0.0f || hitAlong > segLen)
		return false;

	hitT = t;
	hitNormal = segNormal;
	return true;
}

// Keeps the closest hit (ties go to the deeper penetration)
void MergeHit(in float t, in float2 n, in float pen, inout bool hit, inout float hitT, inout float2 hitNormal, inout float hitPenetration)
{
	if (!hit || t < hitT || (t == hitT && pen > hitPenetration))
	{
		hit = true;
		hitT = t;
		hitNormal = n;
		hitPenetration = pen;
	}
}

// Swept circle vs a solid half-tile triangle, cut by a diagonal of the tile.
// rightAngleCorner is the tile corner (each component 0 or 1, relative to tileMin) where the triangle's right angle is.
// The open side of the diagonal faces away from that corner.
//   lower_right (empty lower right): corner (0,0)    lower_left (empty lower left): corner (1,0)
//   upper_left  (empty upper left):  corner (1,1)    upper_right (empty upper right): corner (0,1)
// The swept shape is the triangle grown by circleRadius: three offset edges and three rounded corners.
// Assumes rayDir is normalized
bool RayVsDiagonalTriangle(in float2 rayOrig, in float2 rayDir, in float2 tileMin, in float2 rightAngleCorner, in float circleRadius, out float hitT, out float2 hitNormal, out float hitPenetration)
{
	// +1 if the corner is at 0 (open side is toward +), -1 if the corner is at 1
	float2 openDir = 1.0f - 2.0f * rightAngleCorner;

	float2 diagNormal = openDir * 0.70710678f;
	float2 xEdgeNormal = float2(0.0f, -openDir.y); // the edge along x, at y = corner.y
	float2 yEdgeNormal = float2(-openDir.x, 0.0f); // the edge along y, at x = corner.x

	// triangle corners: pX and pY are the diagonal's ends, p00 is the right angle
	float2 p00 = tileMin + rightAngleCorner;
	float2 pX = tileMin + float2(1.0f - rightAngleCorner.x, rightAngleCorner.y);
	float2 pY = tileMin + float2(rightAngleCorner.x, 1.0f - rightAngleCorner.y);

	bool hit = false;
	hitT = 0.0f;
	hitNormal = float2(0.0f, 0.0f);
	hitPenetration = 0.0f;

	// 3 edges: hypotenuse, right side, bottom side
	// 3 corners
	float t;
	float2 n;
	float pen;

	if (RayVsOffsetSegment(rayOrig, rayDir, pY,  pX, diagNormal,  circleRadius, true,  t, n, pen)) MergeHit(t, n, pen, hit, hitT, hitNormal, hitPenetration);
	if (RayVsOffsetSegment(rayOrig, rayDir, p00, pY, yEdgeNormal, circleRadius, false, t, n, pen)) MergeHit(t, n, pen, hit, hitT, hitNormal, hitPenetration);
	if (RayVsOffsetSegment(rayOrig, rayDir, p00, pX, xEdgeNormal, circleRadius, false, t, n, pen)) MergeHit(t, n, pen, hit, hitT, hitNormal, hitPenetration);
	if (RayVsDisk(rayOrig, rayDir, pY,  circleRadius, t, n, pen)) MergeHit(t, n, pen, hit, hitT, hitNormal, hitPenetration);
	if (RayVsDisk(rayOrig, rayDir, pX,  circleRadius, t, n, pen)) MergeHit(t, n, pen, hit, hitT, hitNormal, hitPenetration);
	if (RayVsDisk(rayOrig, rayDir, p00, circleRadius, t, n, pen)) MergeHit(t, n, pen, hit, hitT, hitNormal, hitPenetration);

	return hit;
}

void AttemptMovePlayer(inout Struct_GameState gs, in float2 moveVec)
{
	// Collision detection and response
	{
		// Get the tile AABB of the motion
		int4 srcAABB = TileAABB(gs.PosXY, c_playerRadiusCollision);
		int4 destAABB = TileAABB(gs.PosXY + moveVec, c_playerRadiusCollision);
		int4 moveAABB = combineAABB(srcAABB, destAABB);

		float moveVegMag = length(moveVec);
		float2 moveVecHat = moveVegMag > 0.0f ? moveVec / moveVegMag : float2(0.0f, 0.0f);

		uint2 tileCoord = gs.TileXY;
		tileCoord.y = c_MapRooms.y - tileCoord.y - 1;
		uint2 mapPixelStart = tileCoord * c_RoomTiles;

		// loop through the tiles and look for collisions
		bool hitObject = false;
		float closestHitT = moveVegMag;
		float2 closestHitNormal = float2(0.0f, 0.0f);
		float closestHitPenetration = 0.0f;
		for (int iy = moveAABB.y; iy <= moveAABB.w; ++iy)
		{
			for (int ix = moveAABB.x; ix <= moveAABB.z; ++ix)
			{
				// Get the map value of this tile
				uint mapValue = (uint)(_loadedTexture_6[mapPixelStart + uint2(ix, iy)]*255.0f).r;

				// Get the info about this tile
				MapTileInfo tileInfo;
				GetMapTileInfo(mapValue, gs.HasLaser, tileInfo);

				switch(tileInfo.intersectionType)
				{
					case TileIntersectionType::none: break;
					case TileIntersectionType::circle:
					{
						float2 circleCenter = float2(ix, iy) + 0.5f;
						float circleRadius = c_playerRadiusCollision + c_terrainCircleRadius;

						float hitT = 0.0f;
						float2 hitNormal = float2(0.0f, 0.0f);
						float hitPenetration = 0.0f;
						bool didHit = RayVsDisk(gs.PosXY, moveVecHat, circleCenter, circleRadius, hitT, hitNormal, hitPenetration);

						if (didHit && (hitT < closestHitT || (hitT == closestHitT && hitPenetration > closestHitPenetration)))
						{
							hitObject = true;
							closestHitT = hitT;
							closestHitNormal = hitNormal;
							closestHitPenetration = hitPenetration;
						}
						break;
					}
					case TileIntersectionType::lower_right:
					case TileIntersectionType::lower_left:
					case TileIntersectionType::upper_left:
					case TileIntersectionType::upper_right:
					{
						// The solid triangle's right angle is in the corner opposite the empty space
						float2 rightAngleCorner = float2(0.0f, 0.0f); // lower_right
						if (tileInfo.intersectionType == TileIntersectionType::lower_left)  rightAngleCorner = float2(1.0f, 0.0f);
						if (tileInfo.intersectionType == TileIntersectionType::upper_left)  rightAngleCorner = float2(1.0f, 1.0f);
						if (tileInfo.intersectionType == TileIntersectionType::upper_right) rightAngleCorner = float2(0.0f, 1.0f);

						float hitT = 0.0f;
						float2 hitNormal = float2(0.0f, 0.0f);
						float hitPenetration = 0.0f;
						bool didHit = RayVsDiagonalTriangle(gs.PosXY, moveVecHat, float2(ix, iy), rightAngleCorner, c_playerRadiusCollision, hitT, hitNormal, hitPenetration);

						if (didHit && (hitT < closestHitT || (hitT == closestHitT && hitPenetration > closestHitPenetration)))
						{
							hitObject = true;
							closestHitT = hitT;
							closestHitNormal = hitNormal;
							closestHitPenetration = hitPenetration;
						}
						break;
					}
					case TileIntersectionType::square:
					{
						float2 squareCenter = float2(ix, iy) + 0.5f;
						float squareRadius = c_playerRadiusCollision + c_terrainSquareRadius;

						float hitT = 0.0f;
						float2 hitNormal = float2(0.0f, 0.0f);
						float hitPenetration = 0.0f;
						bool didHit = RayVsSquare(gs.PosXY, moveVecHat, squareCenter, squareRadius, hitT, hitNormal, hitPenetration);

						if (didHit && (hitT < closestHitT || (hitT == closestHitT && hitPenetration > closestHitPenetration)))
						{
							hitObject = true;
							closestHitT = hitT;
							closestHitNormal = hitNormal;
							closestHitPenetration = hitPenetration;
						}
						break;
					}
					case TileIntersectionType::teleport_tile:
					{
						float2 tileCenter = float2(ix, iy) + 0.5f;
						float2 playerToTile = tileCenter - gs.PosXY;

						if (abs(playerToTile.y) < c_teleportTileDist)
						{
							// TODO: put teleportation info into map, instead of hard coding it here!
							if (all(gs.TileXY == uint2(7, 0)))
							{
								gs.TileXY = uint2(7, 8);
								gs.PosXY = float2(7.5f, 10.0f);
								OnNewRoomEntered(gs);
							}
							else if (all(gs.TileXY == uint2(7, 8)))
							{
								gs.TileXY = uint2(7, 0);
								gs.PosXY = float2(4.5f, 2.0f);
								OnNewRoomEntered(gs);
							}
						}
						break;
					}
					case TileIntersectionType::collect_gun:
					{
						float2 tileCenter = float2(ix, iy) + 0.5f;
						float2 playerToTile = tileCenter - gs.PosXY;
						if (dot(playerToTile, playerToTile) < c_collectGunDist*c_collectGunDist)
							gs.HasLaser = 1;
						break;
					}
					case TileIntersectionType::collect_key:
					{
						float2 tileCenter = float2(ix, iy) + 0.5f;
						float2 playerToTile = tileCenter - gs.PosXY;
						if (dot(playerToTile, playerToTile) < c_collectGunDist*c_collectGunDist)
							gs.ShowingDialog = 2;
						break;
					}
				}
			}
		}

		// depenetrate
		gs.PosXY += closestHitNormal * closestHitPenetration;

		// move
		float dist = max(0.0f, closestHitT - c_raySkin);
		moveVec = moveVecHat * dist;

		if (hitObject)
			gs.Velocity = reflect(gs.Velocity, closestHitNormal) * c_playerBounce;
	}

	// If the player crashes into an enemy, do damage to the player
	for (uint enemyIndex = 0; enemyIndex < _Simulate_0CB.MaxEnemies; ++enemyIndex)
	{
		if (Enemies[enemyIndex].Type == 0)
			continue;

		float hitT;
		float2 hitNormal;
		float hitPenetration;
		if (RayVsDisk(gs.PosXY, moveVec, Enemies[enemyIndex].Pos, c_enemyRadiusCollision + c_playerRadiusCollision, hitT, hitNormal, hitPenetration))
			OnPlayerHit(gs);
	}

	// Move
	gs.PosXY += moveVec;

	// Handle leaving room through the left
	if (gs.PosXY.x < 0.25f)
	{
		if (gs.TileXY.x > 0)
		{
			gs.TileXY.x--;
			gs.PosXY.x = c_RoomTilesF.x - 0.3f;
			OnNewRoomEntered(gs);
		}
		else
		{
			gs.PosXY.x = 0.25f;
			gs.Velocity.x *= -c_playerBounce;
		}
	}
	// Handle leaving room through the right
	else if (gs.PosXY.x > c_RoomTilesF.x - 0.25f)
	{
		if (gs.TileXY.x < c_MapRooms.x-1)
		{
			gs.TileXY.x++;
			gs.PosXY.x = 0.3f;
			OnNewRoomEntered(gs);
		}
		else
		{
			gs.PosXY.x = c_RoomTilesF.x - 0.25f;
			gs.Velocity.x *= -c_playerBounce;
		}
	}

	// Handle leaving room through the top
	if (gs.PosXY.y < 0.25f)
	{
		if (gs.TileXY.y < c_MapRooms.y-1)
		{
			gs.TileXY.y++;
			gs.PosXY.y = c_RoomTilesF.y - 0.3f;
			OnNewRoomEntered(gs);
		}
		else
		{
			gs.PosXY.y = 0.25f;
			gs.Velocity.y *= -c_playerBounce;
		}
	}
	// Handle leaving room through the bottom
	else if (gs.PosXY.y > c_RoomTilesF.y - 0.25f)
	{
		if (gs.TileXY.y > 0)
		{
			gs.TileXY.y--;
			gs.PosXY.y = 0.3f;
			OnNewRoomEntered(gs);
		}
		else
		{
			gs.PosXY.y = c_RoomTilesF.y - 0.25f;
			gs.Velocity.y *= -c_playerBounce;
		}
	}

	gs.PosXY = clamp(gs.PosXY, float2(0.0f, 0.0f), c_RoomTilesF);
}

void AttemptMoveBullet(int index, inout Struct_GameState gs)
{
	float2 moveVec = Bullets[index].Velocity * _Simulate_0CB.iTimeDelta;

	// Collision detection and response
	{
		// Get the tile AABB of the motion
		int4 srcAABB = TileAABB(Bullets[index].Pos, c_bulletRadiusCollision);
		int4 destAABB = TileAABB(Bullets[index].Pos + moveVec, c_bulletRadiusCollision);
		int4 moveAABB = combineAABB(srcAABB, destAABB);

		float moveVegMag = length(moveVec);
		float2 moveVecHat = moveVegMag > 0.0f ? moveVec / moveVegMag : float2(0.0f, 0.0f);

		uint2 tileCoord = gs.TileXY;
		tileCoord.y = c_MapRooms.y - tileCoord.y - 1;
		uint2 mapPixelStart = tileCoord * c_RoomTiles;

		// loop through the tiles and look for collisions
		bool hitObject = false;
		float closestHitT = moveVegMag;
		float2 closestHitNormal = float2(0.0f, 0.0f);
		float closestHitPenetration = 0.0f;
		for (int iy = moveAABB.y; iy <= moveAABB.w; ++iy)
		{
			for (int ix = moveAABB.x; ix <= moveAABB.z; ++ix)
			{
				// Get the map value of this tile
				uint mapValue = (uint)(_loadedTexture_6[mapPixelStart + uint2(ix, iy)]*255.0f).r;

				// Get the info about this tile
				MapTileInfo tileInfo;
				GetMapTileInfo(mapValue, gs.HasLaser, tileInfo);

				switch(tileInfo.intersectionType)
				{
					case TileIntersectionType::none: break;
					case TileIntersectionType::circle:
					{
						float2 circleCenter = float2(ix, iy) + 0.5f;
						float circleRadius = c_bulletRadiusCollision + c_terrainCircleRadius;

						float hitT = 0.0f;
						float2 hitNormal = float2(0.0f, 0.0f);
						float hitPenetration = 0.0f;
						bool didHit = RayVsDisk(Bullets[index].Pos, moveVecHat, circleCenter, circleRadius, hitT, hitNormal, hitPenetration);

						if (didHit && (hitT < closestHitT || (hitT == closestHitT && hitPenetration > closestHitPenetration)))
						{
							hitObject = true;
							closestHitT = hitT;
							closestHitNormal = hitNormal;
							closestHitPenetration = hitPenetration;
						}
						break;
					}
					case TileIntersectionType::lower_right:
					case TileIntersectionType::lower_left:
					case TileIntersectionType::upper_left:
					case TileIntersectionType::upper_right:
					{
						// The solid triangle's right angle is in the corner opposite the empty space
						float2 rightAngleCorner = float2(0.0f, 0.0f); // lower_right
						if (tileInfo.intersectionType == TileIntersectionType::lower_left)  rightAngleCorner = float2(1.0f, 0.0f);
						if (tileInfo.intersectionType == TileIntersectionType::upper_left)  rightAngleCorner = float2(1.0f, 1.0f);
						if (tileInfo.intersectionType == TileIntersectionType::upper_right) rightAngleCorner = float2(0.0f, 1.0f);

						float hitT = 0.0f;
						float2 hitNormal = float2(0.0f, 0.0f);
						float hitPenetration = 0.0f;
						bool didHit = RayVsDiagonalTriangle(Bullets[index].Pos, moveVecHat, float2(ix, iy), rightAngleCorner, c_bulletRadiusCollision, hitT, hitNormal, hitPenetration);

						if (didHit && (hitT < closestHitT || (hitT == closestHitT && hitPenetration > closestHitPenetration)))
						{
							hitObject = true;
							closestHitT = hitT;
							closestHitNormal = hitNormal;
							closestHitPenetration = hitPenetration;
						}
						break;
					}
					case TileIntersectionType::square:
					{
						float2 squareCenter = float2(ix, iy) + 0.5f;
						float squareRadius = c_bulletRadiusCollision + c_terrainSquareRadius;

						float hitT = 0.0f;
						float2 hitNormal = float2(0.0f, 0.0f);
						float hitPenetration = 0.0f;
						bool didHit = RayVsSquare(Bullets[index].Pos, moveVecHat, squareCenter, squareRadius, hitT, hitNormal, hitPenetration);

						if (didHit && (hitT < closestHitT || (hitT == closestHitT && hitPenetration > closestHitPenetration)))
						{
							hitObject = true;
							closestHitT = hitT;
							closestHitNormal = hitNormal;
							closestHitPenetration = hitPenetration;
						}
						break;
					}
				}
			}
		}

		// depenetrate
		Bullets[index].Pos += closestHitNormal * closestHitPenetration;

		// move
		float dist = max(0.0f, closestHitT - c_raySkin);
		moveVec = moveVecHat * dist;

		if (hitObject)
			Bullets[index].Velocity = reflect(Bullets[index].Velocity, closestHitNormal) * c_bulletBounce;
	}

	// Friendly bullets damage enemies 
	if (Bullets[index].State == 1)
	{
		for (uint enemyIndex = 0; enemyIndex < _Simulate_0CB.MaxEnemies; ++enemyIndex)
		{
			if (Enemies[enemyIndex].Type == 0)
				continue;

			float hitT;
			float2 hitNormal;
			float hitPenetration;
			if (RayVsDisk(Bullets[index].Pos, moveVec, Enemies[enemyIndex].Pos, c_enemyRadiusCollision + c_bulletRadiusCollision, hitT, hitNormal, hitPenetration))
			{
				Bullets[index].State = 0;
				if (Enemies[enemyIndex].HP > 0)
					Enemies[enemyIndex].HP--;
				break;
			}
		}
	}
	// Enemy bullets damage the player
	else
	{
		float hitT;
		float2 hitNormal;
		float hitPenetration;
		if (RayVsDisk(Bullets[index].Pos, moveVec, gs.PosXY, c_playerRadiusCollision + c_bulletRadiusCollision, hitT, hitNormal, hitPenetration))
		{
			Bullets[index].State = 0;
			OnPlayerHit(gs);
		}
	}

	// Move
	Bullets[index].Pos += moveVec;
}

void AttemptMoveEnemy(inout Struct_Enemy enemy, in Struct_GameState gs, in float2 moveVec)
{
	// Collision detection and response
	{
		// Get the tile AABB of the motion
		int4 srcAABB = TileAABB(enemy.Pos, c_enemyRadiusCollision);
		int4 destAABB = TileAABB(enemy.Pos + moveVec, c_enemyRadiusCollision);
		int4 moveAABB = combineAABB(srcAABB, destAABB);

		float moveVegMag = length(moveVec);
		float2 moveVecHat = moveVegMag > 0.0f ? moveVec / moveVegMag : float2(0.0f, 0.0f);

		uint2 tileCoord = gs.TileXY;
		tileCoord.y = c_MapRooms.y - tileCoord.y - 1;
		uint2 mapPixelStart = tileCoord * c_RoomTiles;

		// loop through the tiles and look for collisions
		bool hitObject = false;
		float closestHitT = moveVegMag;
		float2 closestHitNormal = float2(0.0f, 0.0f);
		float closestHitPenetration = 0.0f;
		for (int iy = moveAABB.y; iy <= moveAABB.w; ++iy)
		{
			for (int ix = moveAABB.x; ix <= moveAABB.z; ++ix)
			{
				// Get the map value of this tile
				uint mapValue = (uint)(_loadedTexture_6[mapPixelStart + uint2(ix, iy)]*255.0f).r;

				// Get the info about this tile
				MapTileInfo tileInfo;
				GetMapTileInfo(mapValue, gs.HasLaser, tileInfo);

				switch(tileInfo.intersectionType)
				{
					case TileIntersectionType::none: break;
					case TileIntersectionType::circle:
					{
						float2 circleCenter = float2(ix, iy) + 0.5f;
						float circleRadius = c_enemyRadiusCollision + c_terrainCircleRadius;

						float hitT = 0.0f;
						float2 hitNormal = float2(0.0f, 0.0f);
						float hitPenetration = 0.0f;
						bool didHit = RayVsDisk(enemy.Pos, moveVecHat, circleCenter, circleRadius, hitT, hitNormal, hitPenetration);

						if (didHit && (hitT < closestHitT || (hitT == closestHitT && hitPenetration > closestHitPenetration)))
						{
							hitObject = true;
							closestHitT = hitT;
							closestHitNormal = hitNormal;
							closestHitPenetration = hitPenetration;
						}
						break;
					}
					case TileIntersectionType::lower_right:
					case TileIntersectionType::lower_left:
					case TileIntersectionType::upper_left:
					case TileIntersectionType::upper_right:
					{
						// The solid triangle's right angle is in the corner opposite the empty space
						float2 rightAngleCorner = float2(0.0f, 0.0f); // lower_right
						if (tileInfo.intersectionType == TileIntersectionType::lower_left)  rightAngleCorner = float2(1.0f, 0.0f);
						if (tileInfo.intersectionType == TileIntersectionType::upper_left)  rightAngleCorner = float2(1.0f, 1.0f);
						if (tileInfo.intersectionType == TileIntersectionType::upper_right) rightAngleCorner = float2(0.0f, 1.0f);

						float hitT = 0.0f;
						float2 hitNormal = float2(0.0f, 0.0f);
						float hitPenetration = 0.0f;
						bool didHit = RayVsDiagonalTriangle(enemy.Pos, moveVecHat, float2(ix, iy), rightAngleCorner, c_enemyRadiusCollision, hitT, hitNormal, hitPenetration);

						if (didHit && (hitT < closestHitT || (hitT == closestHitT && hitPenetration > closestHitPenetration)))
						{
							hitObject = true;
							closestHitT = hitT;
							closestHitNormal = hitNormal;
							closestHitPenetration = hitPenetration;
						}
						break;
					}
					case TileIntersectionType::square:
					{
						float2 squareCenter = float2(ix, iy) + 0.5f;
						float squareRadius = c_enemyRadiusCollision + c_terrainSquareRadius;

						float hitT = 0.0f;
						float2 hitNormal = float2(0.0f, 0.0f);
						float hitPenetration = 0.0f;
						bool didHit = RayVsSquare(enemy.Pos, moveVecHat, squareCenter, squareRadius, hitT, hitNormal, hitPenetration);

						if (didHit && (hitT < closestHitT || (hitT == closestHitT && hitPenetration > closestHitPenetration)))
						{
							hitObject = true;
							closestHitT = hitT;
							closestHitNormal = hitNormal;
							closestHitPenetration = hitPenetration;
						}
						break;
					}
				}
			}
		}

		// depenetrate
		enemy.Pos += closestHitNormal * closestHitPenetration;

		// move
		float dist = max(0.0f, closestHitT - c_raySkin);
		moveVec = moveVecHat * dist;
	}

	// Move
	enemy.Pos += moveVec;

	enemy.Pos = clamp(enemy.Pos, float2(0.0f, 0.0f), c_RoomTilesF);
}

void SpawnBullet(uint state, float2 position, float2 velocity, float lifetime)
{
	for (uint i = 0; i < _Simulate_0CB.MaxBullets; ++i)
	{
		if (Bullets[i].State == 0)
		{
			Bullets[i].State = state;
			Bullets[i].Pos = position;
			Bullets[i].Velocity = velocity;
			Bullets[i].Lifetime = lifetime;
			return;
		}
	}
}

void SimulateEnemy(inout Struct_Enemy enemy, in Struct_GameState gs)
{
	if (enemy.Type == MonsterType::none)
		return;

	if (enemy.HP == 0)
	{
		enemy.Type = MonsterType::none;
		return;
	}

	float lastStateTimer = enemy.StateTimer;

	// Always subtract time from the state timer
	enemy.StateTimer -= _Simulate_0CB.iTimeDelta;

	// Enemy type specific logic
	switch(enemy.Type)
	{
		// UFOs wander in a random cardinal directions, for 1-2 seconds. They shoot bullets every now and then too in fibonaci directions
		// State meanings:
		// 0: init
		// 1: stand still
		// 2: right
		// 3: left
		// 4: up
		// 5: down
		case MonsterType::ufo:
		{
			// Init
			if (enemy.State == 0)
			{
				enemy.Rotation = RandomFloat01(enemy.RNGSeed) * 2.0f * c_pi;
				enemy.StateTimer = -1.0f;
				enemy.HP = 3;
				enemy.MaxHP = 3;
			}

			// Advance rotation
			enemy.Rotation = (enemy.Rotation + c_ufoRotationSpeed * _Simulate_0CB.iTimeDelta) % (2.0f * c_pi);

			// choose a new state when the timer runs out
			if (enemy.StateTimer <= 0.0f)
			{
				enemy.State = (HashPCG(enemy.RNGSeed) % 5) + 1;
				enemy.StateTimer = RandomFloat01(enemy.RNGSeed) + 1.0f;
			}

			// Find the direction to move for this state
			float2 moveDir = float2(0.0f, 0.0f);
			switch(enemy.State)
			{
				case 1: break;
				case 2: moveDir = float2( 1.0f,  0.0f); break;
				case 3: moveDir = float2(-1.0f,  0.0f); break;
				case 4: moveDir = float2( 0.0f,  1.0f); break;
				case 5: moveDir = float2( 0.0f, -1.0f); break;
			}

			// Shoot a bullet if we should
			if (floor(lastStateTimer * c_ufoShootRate) != floor(enemy.StateTimer * c_ufoShootRate))
			{
				float angle = RandomFloat01(enemy.RNGSeed) * 2.0f * c_pi;
				float2 dir = float2(cos(angle), sin(angle));
				SpawnBullet(2, enemy.Pos, dir * c_ufoShotSpeed, c_ufoShotLifetime);
			}

			// get the movement vector
			float2 moveVec = moveDir * _Simulate_0CB.iTimeDelta * c_ufoSpeed;

			// Move ship
			AttemptMoveEnemy(enemy, gs, moveVec);

			break;
		}
	}
}

[numthreads(8, 8, 1)]
#line 1099
void mainSim(uint3 DTid : SV_DispatchThreadID)
{
	// Initialize state
	Struct_GameState gs = gameState[0];
	if (_Simulate_0CB.FrameIndex == 0 || gs.HP == 0)
		Initialize(gs);

	if (gs.ShowingDialog != 0)
	{
		if (_Simulate_0CB.MouseState.z != 0)
			gs.ShowingDialog = 0;
	}
	else
	{
		// Get input
		float2 thrustVec = float2(0.0f, 0.0f);
		if (KeyPressed(KEY_LEFT) || KeyPressed(KEY_A))
			thrustVec.x -= 1.0f;

		if (KeyPressed(KEY_RIGHT) || KeyPressed(KEY_D))
			thrustVec.x += 1.0f;

		if (KeyPressed(KEY_UP) || KeyPressed(KEY_W))
			thrustVec.y -= 1.0f;

		if (KeyPressed(KEY_DOWN) || KeyPressed(KEY_S))
			thrustVec.y += 1.0f;

		// Acceleration
		if (any(thrustVec != 0.0f))
		{
			thrustVec = normalize(thrustVec);
			gs.Velocity += thrustVec * c_playerAccel * _Simulate_0CB.iTimeDelta;
		}
	}

	// drag
	gs.Velocity *= exp(-c_playerDecel * _Simulate_0CB.iTimeDelta);

	// Enforce max speed
	float playerSpeed = length(gs.Velocity);
	if (playerSpeed > c_playerMaxSpeed)
		gs.Velocity *= c_playerMaxSpeed / playerSpeed;

	// get the movement vector
	float2 moveVec = gs.Velocity * _Simulate_0CB.iTimeDelta;

	// Move ship
	AttemptMovePlayer(gs, moveVec);

	// Point ship at mouse
	float2 mousePosTiles = _Simulate_0CB.MouseState.xy * c_RoomTilesF / float2( _Simulate_0CB.RenderSize);
	float2 playerToMouse = mousePosTiles - gs.PosXY;
	gs.Rotation = atan2(-playerToMouse.y, playerToMouse.x) + c_pi / 2.0f;

	// Advance time
	gs.Time = (gs.Time + _Simulate_0CB.iTimeDelta) % 3600.0f;

	// Handle the player shooting.
	// If they hold down the mouse button, there's a delay.
	// Else it shoots as fast as they can click
	if (_Simulate_0CB.MouseState.z != 0 && gs.HasLaser != 0)
	{
		if (gs.ShotTimer >= c_playerShootDelay)
		{
			gs.ShotTimer = 0.0f;
			SpawnBullet(1, gs.PosXY, normalize(playerToMouse) * c_playerShotSpeed, c_playerShotLifetime);
		}
		else
		{
			gs.ShotTimer += _Simulate_0CB.iTimeDelta;
		}
	}
	else
	{
		gs.ShotTimer = c_playerShootDelay;
	}

	// Simulate the bullets
	for (uint i = 0; i < _Simulate_0CB.MaxBullets; ++i)
	{
		if (Bullets[i].State == 0)
			continue;

		Bullets[i].Lifetime -= _Simulate_0CB.iTimeDelta;
		if (Bullets[i].Lifetime < 0.0f)
		{
			Bullets[i].State = 0;
			continue;
		}

		AttemptMoveBullet(i, gs);

		if (any(Bullets[i].Pos < 0.0f) || any(Bullets[i].Pos > c_RoomTilesF))
		{
			Bullets[i].State = 0;
			continue;
		}
	}

	// Simulate the enemies
	for (uint i = 0; i < _Simulate_0CB.MaxEnemies; ++i)
		SimulateEnemy(Enemies[i], gs);

	// reduce invuln timer
	gs.InvulnTimer = max(gs.InvulnTimer - _Simulate_0CB.iTimeDelta, 0.0f);

	// Unstick buttons
	{
		if ((bool)_Simulate_0CB.UnstickUp != 0)
			gs.PosXY.y -= 0.25f;

		if ((bool)_Simulate_0CB.UnstickDown != 0)
			gs.PosXY.y += 0.25f;

		if ((bool)_Simulate_0CB.UnstickLeft != 0)
			gs.PosXY.x -= 0.25f;

		if ((bool)_Simulate_0CB.UnstickRight != 0)
			gs.PosXY.x += 0.25f;
	}

	// Store game state
	gameState[0] = gs;
}

/*
Shader Resources:
	Buffer gameState (as UAV)
	Buffer Bullets (as UAV)
	Buffer Enemies (as UAV)
*/

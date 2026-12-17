#include "shared.hlsli"

// Unnamed technique, shader Simulate
/*$(ShaderResources)*/

bool KeyPressed(uint key)
{
	return Keys[key] != 0;
}

void Initialize(inout Struct_GameState gs)
{
    gs.TileXY = uint2(7, 0);
    gs.PosXY = c_RoomTilesF / 2.0f;
	gs.Velocity = float2(0.0f, 0.0f);
	gs.Rotation = 0.0f;
}

// if p and radius is in tiles, returns the minxy and maxxy of the tiles this circle overlaps with
int4 TileAABB(in float2 p, in float radius)
{
	return int4(
		floor(p - radius.xx),
		ceil(p + radius.xx)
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
	static const float a = 1.0f; //dot(rayDir, rayDir);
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
				uint mapValue = /*$(Image2D:map.png:R8_UINT:uint:false:false)*/[mapPixelStart + uint2(ix, iy)];

				// Get the info about this tile
				uint imageID;
				float rotation;
				float4 tint;
				uint intersectionType;
				GetMapTileInfo(mapValue, imageID, rotation, tint, intersectionType);

				switch(intersectionType)
				{
					case TileIntersectionType::none: break;
					case TileIntersectionType::circle:
					{
						float2 circleCenter = float2(ix, iy) + 0.5f;
						float circleRadius = c_playerRadiusCollision + c_terrainCircleRadius;

						float hitT = 0.0f;
						float2 hitNormal = float2(0.0f, 0.0f);
						float hitPenetration = 0.0f;
						if (!RayVsDisk(gs.PosXY, moveVecHat, circleCenter, circleRadius, hitT, hitNormal, hitPenetration))
							continue;

						if (hitT < closestHitT || (hitT == closestHitT && hitPenetration > closestHitPenetration))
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
						if (!RayVsSquare(gs.PosXY, moveVecHat, squareCenter, squareRadius, hitT, hitNormal, hitPenetration))
							continue;

						if (hitT < closestHitT || (hitT == closestHitT && hitPenetration > closestHitPenetration))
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

		// depenetrate
		gs.PosXY += closestHitNormal * closestHitPenetration;

		// move
		float dist = max(0.0f, closestHitT - c_raySkin);
		moveVec = moveVecHat * dist;

		if (hitObject)
			gs.Velocity = reflect(gs.Velocity, closestHitNormal) * c_playerBounce;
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
		}
		else
		{
			gs.PosXY.y = c_RoomTilesF.y - 0.25f;
			gs.Velocity.y *= -c_playerBounce;
		}
	}

	gs.PosXY = clamp(gs.PosXY, float2(0.0f, 0.0f), c_RoomTilesF);
}

/*$(_compute:main)*/(uint3 DTid : SV_DispatchThreadID)
{
	// Initialize state
	Struct_GameState gs = gameState[0];
	if (/*$(Variable:FrameIndex)*/ == 0)
		Initialize(gs);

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
		gs.Velocity += thrustVec * c_playerAccel * /*$(Variable:iTimeDelta)*/;
	}

	// drag
	gs.Velocity *= exp(-c_playerDecel * /*$(Variable:iTimeDelta)*/);

	// Enforce max speed
	float playerSpeed = length(gs.Velocity);
	if (playerSpeed > c_playerMaxSpeed)
		gs.Velocity *= c_playerMaxSpeed / playerSpeed;

	// get the movement vector
	float2 moveVec = gs.Velocity * /*$(Variable:iTimeDelta)*/;

	// Move ship
	AttemptMovePlayer(gs, moveVec);

	// Point ship at mouse
	float2 mousePosTiles = /*$(Variable:MouseState)*/.xy * c_RoomTilesF / float2( /*$(Variable:RenderSize)*/);
	float2 playerToMouse = mousePosTiles - gs.PosXY;
	gs.Rotation = atan2(-playerToMouse.y, playerToMouse.x) + c_pi / 2.0f;

	// Store game state
	gameState[0] = gs;
}

/*
Shader Resources:
	Texture map (as SRV)
	Buffer gameState (as UAV)
*/

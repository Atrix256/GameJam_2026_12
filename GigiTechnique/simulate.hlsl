// Unnamed technique, shader Simulate
/*$(ShaderResources)*/

/*$(Embed:shared.hlsli)*/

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

void AttemptMovePlayer(inout Struct_GameState gs, in float2 moveVec)
{
	// TODO: collision detection / response for ship. Should ship bounce off wall or just stop? Maybe make a bounce multiplier.
	gs.PosXY += moveVec;

	// Handle leaving room through the left
	if (gs.PosXY.x < 0.25f)
	{
		if (gs.TileXY.x > 0)
		{
			gs.TileXY.x--;
			gs.PosXY.x = c_RoomTilesF.x - 1.0f;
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
			gs.PosXY.x = 0.25f;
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
			gs.PosXY.y = c_RoomTilesF.y - 0.25f;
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
			gs.PosXY.y = 0.25f;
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

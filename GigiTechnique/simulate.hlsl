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
	gs.PosXY += moveVec;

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

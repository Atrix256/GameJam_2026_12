#include "shared.hlsli"

// Unnamed technique, shader Simulate
/*$(ShaderResources)*/

bool KeyPressed(float key)
{
	return Keys[key] != 0.0f;
}

void Initialize(inout Struct_GameState gs)
{
    gs.TileXY = uint2(7, 0);
    gs.PosXY = c_RoomTilesF / 2.0f;
}

/*$(_compute:main)*/(uint3 DTid : SV_DispatchThreadID)
{
	Struct_GameState gs = gameState[0];

	if (/*$(Variable:FrameIndex)*/ == 0)
		Initialize(gs);

	if (KeyPressed(KEY_LEFT) || KeyPressed(KEY_A))
	{
		gs.PosXY.x -= c_playerSpeed * /*$(Variable:iTimeDelta)*/;
	}

	if (KeyPressed(KEY_RIGHT) || KeyPressed(KEY_D))
	{
		gs.PosXY.x += c_playerSpeed * /*$(Variable:iTimeDelta)*/;
	}

	if (KeyPressed(KEY_UP) || KeyPressed(KEY_W))
	{
		gs.PosXY.y -= c_playerSpeed * /*$(Variable:iTimeDelta)*/;
	}

	if (KeyPressed(KEY_DOWN) || KeyPressed(KEY_S))
	{
		gs.PosXY.y += c_playerSpeed * /*$(Variable:iTimeDelta)*/;
	}

	gameState[0] = gs;
}

/*
Shader Resources:
	Texture map (as SRV)
	Buffer gameState (as UAV)
*/

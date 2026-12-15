#include "shared.hlsli"

// Unnamed technique, shader Simulate
/*$(ShaderResources)*/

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

	gameState[0] = gs;
}

/*
Shader Resources:
	Texture map (as SRV)
	Buffer gameState (as UAV)
*/

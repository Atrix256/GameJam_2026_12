// Unnamed technique, shader Render
/*$(ShaderResources)*/

static const uint2 c_RoomTiles = uint2(16, 11);
static const float2 c_RoomTilesF = float2(c_RoomTiles);

static const uint2 c_MapRooms = uint2(16, 16);
static const float2 c_MapRoomsF = float2(c_MapRooms);

void DrawImage(uint mapValue, float2 uv)
{
	
}

/*$(_compute:main)*/(uint3 DTid : SV_DispatchThreadID)
{
	// Get the game state
	Struct_GameState gs = gameState[0];

	uint2 px = DTid.xy;

	// Calculate the screen tile, and the UV coordinate within that screen tile
	float2 tilexy = float2(px) * c_RoomTilesF / float2( /*$(Variable:RenderSize)*/);
	float2 tileuv = frac(tilexy);
	tilexy = floor(tilexy);

	// Get the map value of this tile
	uint2 tileCoord = gs.TileXY;
	tileCoord.y = c_MapRooms.y - tileCoord.y - 1;
	uint2 mapPixelStart = tileCoord * c_RoomTiles;
	uint mapValue = map[mapPixelStart + uint2(tilexy)];

	//float3 color = artTiles.SampleGrad(linearSampler, float3(tileuv, mapValue), 0, 0); // TODO: get derivatives

	float4 texel = artTiles.SampleLevel(linearSampler, float3(tileuv, mapValue), 1);

	Debug[px] = float4(mapPixelStart, mapPixelStart + uint2(tilexy));

	color[px] = float4(texel.rgb, 1.0f); // TODO: alpha blending

	// TODO: need to handle aspect ratio and make tiles square. make it work both when too wide and too skinny
	// TODO: handle transparency. Need to have some nebula background or something that the transparency is blended against. use background. maybe gauss blur it.
}

/*
Shader Resources:
	Texture color (as UAV)
	Texture map (as SRV)
	Buffer gameState (as SRV)
	Texture artTiles (as SRV)
	Texture background (as SRV)
Shader Samplers:
	linearSampler filter: MinMagMipLinear addressmode: Clamp
*/

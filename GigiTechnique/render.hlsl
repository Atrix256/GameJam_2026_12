// Unnamed technique, shader Render
/*$(ShaderResources)*/

/*$(Embed:shared.hlsli)*/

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

float DegreesToRadians(float deg)
{
	return deg * c_pi / 180.0f;
}

float3 DrawBackground(float2 uv)
{
	float2 uvx = uv + float2(1.0f, 0.0f) / float2( /*$(Variable:RenderSize)*/);
	float2 uvy = uv + float2(0.0f, 1.0f) / float2( /*$(Variable:RenderSize)*/);
	return /*$(Image2D:Art/kenney_skyboxes-space/Skyboxes/skybox-space-nebula.png:RGBA8_Unorm_sRGB:float4:true:true)*/.SampleGrad(linearSampler, uv, uvx-uv, uvy-uv).rgb;
}

float3 DrawMap(uint mapValue, float2 uv, float3 lastColor)
{
	uint image = 0;
	float rotation = 0.0f;

	switch(mapValue)
	{
		case 0: return lastColor; // empty space, don't do anything

		// Brown cave images
		case 1: image = 1; break;
		case 2: image = 0; rotation = DegreesToRadians(270.0f); break;  // diagonal - lower right
		case 3: image = 0; rotation = DegreesToRadians(180.0f); break;  // diagonal - lower left
		case 4: image = 0; rotation = DegreesToRadians( 90.0f); break;  // diagonal - upper left
		case 5: image = 0; rotation = DegreesToRadians(  0.0f); break;  // diagonal - upper right

		// Black cave entrance doorway
		case 6: return float3(0.0f, 0.0f, 0.0f); break;

		// Unknown tile: make it magenta
		default: return float3(1.0f, 0.0f, 1.0f);
	}

	float2 uvx = uv + float2(c_RoomTilesF.x, 0.0f) / float2( /*$(Variable:RenderSize)*/);
	float2 uvy = uv + float2(0.0f, c_RoomTilesF.y) / float2( /*$(Variable:RenderSize)*/);

	uv = RotateUV(uv, rotation);
	uvx = RotateUV(uvx, rotation);
	uvy = RotateUV(uvy, rotation);

	float4 texel = /*$(Image2DArray:Art/kenney_platformer-art-requests/Tiles/%i.png:RGBA8_Unorm_sRGB:float4:true:true)*/.SampleGrad(linearSampler, float3(uv, image), uvx-uv, uvy-uv);

	return lerp(lastColor, texel.rgb, texel.a);
}

float3 DrawPlayer(float2 pxTile, Struct_GameState gs, float3 lastColor)
{
	float2 uv = ((gs.PosXY - pxTile)*2.0f) + 0.5f;

	float2 uvx = uv + float2(1.0f, 0.0f) / float2( /*$(Variable:RenderSize)*/);
	float2 uvy = uv + float2(0.0f, 1.0f) / float2( /*$(Variable:RenderSize)*/);

	uv = RotateUV(uv, gs.Rotation);
	uvx = RotateUV(uvx, gs.Rotation);
	uvy = RotateUV(uvy, gs.Rotation);

	if (all(uv == saturate(uv)))
	{
		float4 texel = /*$(Image2D:Art/kenney_space-shooter-remastered/PNG/playerShip1_green.png:RGBA8_Unorm_sRGB:float4:true:true)*/.SampleGrad(linearSampler, uv, uvx-uv, uvy-uv);
		return lerp(lastColor, texel.rgb, texel.a);
	}

	return lastColor;
}

/*$(_compute:main)*/(uint3 DTid : SV_DispatchThreadID)
{
	// Get the game state
	Struct_GameState gs = gameState[0];

	uint2 px = DTid.xy;
	float2 screenUV = float2(px) / float2(/*$(Variable:RenderSize)*/);

	// Calculate the screen tile, and the UV coordinate within that screen tile
	float2 tilexyF = float2(px) * c_RoomTilesF / float2( /*$(Variable:RenderSize)*/);
	float2 tileuv = frac(tilexyF);
	float2 tilexy = floor(tilexyF);

	// Get the map value of this tile
	uint2 tileCoord = gs.TileXY;
	tileCoord.y = c_MapRooms.y - tileCoord.y - 1;
	uint2 mapPixelStart = tileCoord * c_RoomTiles;

	uint mapValue = /*$(Image2D:map.png:R8_UINT:uint:false:false)*/[mapPixelStart + uint2(tilexy)];

	// Draw the background
	float3 texel = DrawBackground(screenUV);

	// Draw the map pixels
	texel = DrawMap(mapValue, tileuv, texel);

	// Draw the player
	texel = DrawPlayer(tilexyF, gs, texel);

	// Draw the enemies
	// TODO: this

	Debug[px] = float4(mapPixelStart + uint2(tilexy), mapValue, 1.0f);

	color[px] = float4(LinearToSRGB(texel), 1.0f);
}

/*
Shader Resources:
	Texture map (as SRV)
	Buffer gameState (as SRV)
	Texture color (as UAV)
	Texture Debug (as UAV)
Shader Samplers:
	linearSampler filter: MinMagMipLinear addressmode: Clamp
*/

/*
TODO:
* draw enemies
* make player rotate to face mouse cursor
 * space bar to shoot
* make player movement be better (start up, go, coast to a stop)
* collision detection of player with walls, and enemies
* go into cave to get the laser and enable shooting
* make screen scroll when player gets to the edge of the screen

Rendering:
* should we deal with aspect ratio? or maybe make render size be such that the tiles are square?
* parallax on the background image as player moves? may need a wrap sampler instead of clamp (or reset parallax when scroll between rooms). also stars?

*/
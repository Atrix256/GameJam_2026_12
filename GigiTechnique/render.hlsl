#include "shared.hlsli"

// Unnamed technique, shader Render
/*$(ShaderResources)*/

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

	float2 uvx = uv + float2(1.0f, 0.0f) / float2( /*$(Variable:RenderSize)*/);
	float2 uvy = uv + float2(0.0f, 1.0f) / float2( /*$(Variable:RenderSize)*/);
	return /*$(Image2D:Art/kenney_skyboxes-space/Skyboxes/skybox-space-nebula.png:RGBA8_Unorm_sRGB:float4:true:true)*/.SampleGrad(linearWrapSampler, uv, uvx-uv, uvy-uv).rgb;
}

float3 DrawRoom(uint mapValue, float2 uv, float3 lastColor, Struct_GameState gs)
{
	uint imageID;
	float rotation;
	float4 tint;
	uint intersectionType;
	GetMapTileInfo(mapValue, gs.HasLaser, imageID, rotation, tint, intersectionType);

	float2 uvx = uv + float2(c_RoomTilesF.x, 0.0f) / float2( /*$(Variable:RenderSize)*/);
	float2 uvy = uv + float2(0.0f, c_RoomTilesF.y) / float2( /*$(Variable:RenderSize)*/);

	uv = RotateUV(uv, rotation);
	uvx = RotateUV(uvx, rotation);
	uvy = RotateUV(uvy, rotation);

	float4 texel = /*$(Image2DArray:Art/kenney_platformer-art-requests/Tiles/%i.png:RGBA8_Unorm_sRGB:float4:true:true)*/.SampleGrad(linearClampSampler, float3(uv, imageID), uvx-uv, uvy-uv) * tint;

	return lerp(lastColor, texel.rgb, texel.a);
}

float3 DrawPlayer(float2 pxTile, Struct_GameState gs, float3 lastColor)
{
	float2 uv = ((gs.PosXY - pxTile) / c_playerRadiusRender) + 0.5f;

	float2 uvx = uv + float2(1.0f, 0.0f) / float2( /*$(Variable:RenderSize)*/);
	float2 uvy = uv + float2(0.0f, 1.0f) / float2( /*$(Variable:RenderSize)*/);

	uv = RotateUV(uv, gs.Rotation);
	uvx = RotateUV(uvx, gs.Rotation);
	uvy = RotateUV(uvy, gs.Rotation);

	if (all(uv == saturate(uv)))
	{
		float4 texel = /*$(Image2D:Art/kenney_space-shooter-remastered/PNG/playerShip1_green.png:RGBA8_Unorm_sRGB:float4:true:true)*/.SampleGrad(linearClampSampler, uv, uvx-uv, uvy-uv);
		return lerp(lastColor, texel.rgb, texel.a);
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

float3 DrawBullets(float2 pxTile, float3 texel)
{
	for (uint i = 0; i < /*$(Variable:MaxBullets)*/; ++i)
	{
		if (Bullets[i].State == 0)
			continue;

		float4 tint = (Bullets[i].State == 1) ? float4(1.0f, 1.0f, 0.0f, 1.0f) : float4(1.0f, 0.0f, 0.0f, 1.0f);

		float2 uv = ((Bullets[i].Pos - pxTile) / c_bulletRadiusRender) + 0.5f;
		float2 uvx = uv + float2(1.0f, 0.0f) / float2( /*$(Variable:RenderSize)*/);
		float2 uvy = uv + float2(0.0f, 1.0f) / float2( /*$(Variable:RenderSize)*/);

		if (all(uv == saturate(uv)))
		{
			float4 bulletColor = /*$(Image2DArray:Art/kenney_platformer-art-requests/Tiles/%i.png:RGBA8_Unorm_sRGB:float4:true:true)*/.SampleGrad(linearClampSampler, float3(uv, 28), uvx-uv, uvy-uv) * tint;

			texel = lerp(texel, bulletColor.rgb, bulletColor.a);
		}
	}

	return texel;
}

/*$(_compute:main)*/(uint3 DTid : SV_DispatchThreadID)
{
	// Get the game state
	Struct_GameState gs = gameState[0];

	uint2 px = DTid.xy;
	float2 screenUV = float2(px) / float2(/*$(Variable:RenderSize)*/);

	// Calculate the screen tile, and the UV coordinate within that screen tile
	float2 tilexyF = float2(px) * c_RoomTilesF / float2(/*$(Variable:RenderSize)*/);
	float2 tileuv = frac(tilexyF);
	float2 tilexy = floor(tilexyF);

	// Get the map value of this tile
	uint2 tileCoord = gs.TileXY;
	tileCoord.y = c_MapRooms.y - tileCoord.y - 1;
	uint2 mapPixelStart = tileCoord * c_RoomTiles;

	uint mapValue = /*$(Image2D:map.png:R8_UINT:uint:false:false)*/[mapPixelStart + uint2(tilexy)];

	// Draw the background
	float3 texel = DrawBackground(screenUV, gs.Time);

	// Draw the room pixels
	texel = DrawRoom(mapValue, tileuv, texel, gs);

	// Draw the player
	texel = DrawPlayer(tilexyF, gs, texel);

	// Draw the enemies
	// TODO: this

	// Draw the bullets
	texel = DrawBullets(tilexyF, texel);

	// Draw the minimap
	texel = DrawMinimap(px, gs.TileXY, texel);

	//Debug[px] = float4(mapPixelStart + uint2(tilexy), mapValue, 1.0f);

	color[px] = float4(LinearToSRGB(texel), 1.0f);
}

/*
Shader Resources:
	Buffer gameState (as SRV)
	Buffer Bullets (as SRV)
	Texture color (as UAV)
Shader Samplers:
	linearClampSampler filter: MinMagMipLinear addressmode: Clamp
	linearWrapSampler filter: MinMagMipLinear addressmode: Wrap
*/

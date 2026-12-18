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

float3 DrawRoomTile(uint mapValue, float2 uv, float3 lastColor, Struct_GameState gs)
{
	MapTileInfo tileInfo;
	GetMapTileInfo(mapValue, gs.HasLaser, tileInfo);

	float2 uvx = uv + float2(c_RoomTilesF.x, 0.0f) / float2( /*$(Variable:RenderSize)*/);
	float2 uvy = uv + float2(0.0f, c_RoomTilesF.y) / float2( /*$(Variable:RenderSize)*/);

	uv = RotateUV(uv, tileInfo.rotation);
	uvx = RotateUV(uvx, tileInfo.rotation);
	uvy = RotateUV(uvy, tileInfo.rotation);

	float4 texel = /*$(Image2DArray:Art/kenney_platformer-art-requests/Tiles/%i.png:RGBA8_Unorm_sRGB:float4:true:true)*/.SampleGrad(linearClampSampler, float3(uv, tileInfo.imageID), uvx-uv, uvy-uv) * tileInfo.tint;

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
		float hpPercent = float(gs.HP) / float(c_playerMaxHP);
		float4 tint = float4(1.0f, hpPercent, hpPercent, 1.0f);

		if (gs.InvulnTimer > 0.0f)
			tint.a = (sin(gs.InvulnTimer * 2.0f * c_pi * 4.0f) * 0.5f + 0.5f) * 0.5f + 0.25f;

		float4 texel = /*$(Image2D:Art/kenney_space-shooter-remastered/PNG/playerShip1_green.png:RGBA8_Unorm_sRGB:float4:true:true)*/.SampleGrad(linearClampSampler, uv, uvx-uv, uvy-uv);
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

	float2 screenUV = float2(px) / float2(/*$(Variable:RenderSize)*/);

	uint2 imageSize = uint2(100, 100);
	
	if (gs.ShowingDialog == 1)
		/*$(Image2D:Art/intro.png:RGBA8_Unorm_sRGB:float4:true:true)*/.GetDimensions(imageSize.x, imageSize.y);
	else if (gs.ShowingDialog == 2)
		/*$(Image2D:Art/outro.png:RGBA8_Unorm_sRGB:float4:true:true)*/.GetDimensions(imageSize.x, imageSize.y);

	int2 dialogPos = (int2(/*$(Variable:RenderSize)*/) - int2(imageSize)) / 2;
	int2 relpx = int2(px) - dialogPos;

	if (any(relpx < 0) || any(relpx >= imageSize))
		return texel;

	float2 uv = float2(relpx) / float2(imageSize);
	float2 uvx = uv + float2(1.0f, 0.0f) / float2( /*$(Variable:RenderSize)*/);
	float2 uvy = uv + float2(0.0f, 1.0f) / float2( /*$(Variable:RenderSize)*/);

	float4 texPxColor = float4(0.0f, 0.0f, 0.0f, 1.0f);

	if (gs.ShowingDialog == 1)
		texPxColor = /*$(Image2D:Art/intro.png:RGBA8_Unorm_sRGB:float4:true:true)*/.SampleGrad(linearClampSampler, uv, uvx-uv, uvy-uv);
	else if (gs.ShowingDialog == 2)
		texPxColor = /*$(Image2D:Art/outro.png:RGBA8_Unorm_sRGB:float4:true:true)*/.SampleGrad(linearClampSampler, uv, uvx-uv, uvy-uv);

	return lerp(texel, texPxColor.rgb, texPxColor.a);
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

float3 DrawEnemies(float2 pxTile, float3 texel)
{
	for (uint i = 0; i < /*$(Variable:MaxEnemies)*/; ++i)
	{
		if (Enemies[i].Type == 0)
			continue;

		float2 uv = ((Enemies[i].Pos - pxTile) / c_enemyRadiusRender) + 0.5f;
		float2 uvx = uv + float2(1.0f, 0.0f) / float2( /*$(Variable:RenderSize)*/);
		float2 uvy = uv + float2(0.0f, 1.0f) / float2( /*$(Variable:RenderSize)*/);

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

					float4 enemyColor = /*$(Image2D:Art/kenney_space-shooter-remastered/PNG/ufoRed.png:RGBA8_Unorm_sRGB:float4:true:true)*/.SampleGrad(linearClampSampler, uv, uvx-uv, uvy-uv);
					texel = lerp(texel, enemyColor.rgb*tint, enemyColor.a);
				}
				break;
			}
		}
	}

	return texel;
}

/*$(_compute:mainRender)*/(uint3 DTid : SV_DispatchThreadID)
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

	uint mapValue = (uint)(/*$(Image2D:map.png:RGBA8_Unorm:float4:false:false)*/[mapPixelStart + uint2(tilexy)]*255.0f).r;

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
	//Debug[px] = float4(/*$(Image2D:map.png:RGBA8_Unorm:float4:false:false)*/[mapPixelStart + uint2(tilexy)]*255.0f);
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

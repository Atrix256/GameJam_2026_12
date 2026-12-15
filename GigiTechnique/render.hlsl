// Unnamed technique, shader Render
/*$(ShaderResources)*/

static const uint2 c_RoomTiles = uint2(16, 11);
static const float2 c_RoomTilesF = float2(c_RoomTiles);

static const uint2 c_MapRooms = uint2(16, 16);
static const float2 c_MapRoomsF = float2(c_MapRooms);

static const float c_pi = 3.14159265359f;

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

float3 DrawImage(uint mapValue, float2 uv, float2 screenUV)
{
	float3 ret = background.SampleLevel(linearSampler, screenUV, 1.0f).rgb;

	uint image = 0;
	float rotation = 0.0f;

	switch(mapValue)
	{
		case 0: return ret; // empty space, don't do anything
		case 1: image = 1; break;
		case 2: image = 0; rotation = DegreesToRadians(270.0f); break;  // diagonal - lower right
		case 3: image = 0; rotation = DegreesToRadians(180.0f); break;  // diagonal - lower left
		case 4: image = 0; rotation = DegreesToRadians( 90.0f); break;  // diagonal - upper left
		case 5: image = 0; rotation = DegreesToRadians(  0.0f); break;  // diagonal - upper right
		case 6: return float3(0.0f, 0.0f, 0.0f); // A black doorway
		{
			break;
		}
		// Unknown tile: make it magenta
		default:
		{
			return float3(1.0f, 0.0f, 1.0f);
		}
	}

	uv = RotateUV(uv, rotation);

	//float3 color = artTiles.SampleGrad(linearSampler, float3(uv, mapValue), 0, 0); // TODO: get derivatives

	float4 texel = artTiles.SampleLevel(linearSampler, float3(uv, image), 1);
	ret = lerp(ret, texel.rgb, texel.a);
	return ret;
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

	// Get the pixel color for this map value
	float3 texel = DrawImage(mapValue, tileuv, float2(DTid.xy) / float2(/*$(Variable:RenderSize)*/));

	Debug[px] = float4(mapPixelStart, mapPixelStart + uint2(tilexy));

	color[px] = float4(texel, 1.0f); // TODO: alpha blending

	// TODO: when writing a UAV need to convert from linear to sRGB
	// TODO: parallax on the background image as player moves? may need a wrap sampler instead of clamp. also stars?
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

// Unnamed technique, shader Render
/*$(ShaderResources)*/

/*$(_compute:main)*/(uint3 DTid : SV_DispatchThreadID)
{
	uint2 px = DTid.xy;
	float2 uv = float2(DTid.xy) / float2( /*$(Variable:RenderSize)*/);
	color[px] = float4(uv, 0.0f, 1.0f);
}

/*
Shader Resources:
	Texture color (as UAV)
	Texture map (as SRV)
	Buffer gameState (as SRV)
	Texture artTiles (as SRV)
Shader Samplers:
	linearSampler filter: MinMagMipLinear addressmode: Clamp
*/

// Unnamed technique, shader Render
/*$(ShaderResources)*/

/*$(_compute:main)*/(uint3 DTid : SV_DispatchThreadID)
{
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

import * as Shared from './Shared.js';

function isNode() {
    return typeof process !== 'undefined' && process.versions?.node;
}

let fs;
let PNG;
if (isNode()) {
    await import('webgpu')
        .then((module) => { Object.assign(globalThis, module.globals); })
        .catch((error) => console.error('Error loading module:', error));

    fs = await import('node:fs');

    await import('pngjs')
        .then((module) => {PNG = module.PNG;})
        .catch((error) => console.error('Error loading module:', error));
}

String.prototype.hashCode = function ()
{
    let hash = 0;
    for (let i = 0; i < this.length; i++)
    {
        let chr = this.charCodeAt(i);
        hash = ((hash << 5) - hash) + chr;
        hash |= 0;
    }
    return hash;
}

class class_LozInSpace
{
loadingPromises = new Set();
waitingOnPromises = false;

// -------------------- Shaders
// Shader code for Compute shader "Render_0", node "Render"
static ShaderCode_Render_Render_0 = `
struct Struct_GameState_std430_0
{
    @align(8) TileXY_0 : vec2<u32>,
    @align(8) HasLaser_0 : u32,
    @align(4) RNGSeed_0 : u32,
    @align(8) PosXY_0 : vec2<f32>,
    @align(8) Velocity_0 : vec2<f32>,
    @align(8) Rotation_0 : f32,
    @align(4) Time_0 : f32,
    @align(8) ShotTimer_0 : f32,
    @align(4) HP_0 : u32,
    @align(8) InvulnTimer_0 : f32,
    @align(4) ShowingDialog_0 : u32,
    @align(8) Pad1_0 : vec2<f32>,
};

@binding(1) @group(0) var<storage, read> gameState : array<Struct_GameState_std430_0>;

struct Struct_Render_0CB_std140_0
{
    @align(16) BulletBounce_0 : f32,
    @align(4) BulletRadiusCollision_0 : f32,
    @align(8) BulletRadiusRender_0 : f32,
    @align(4) EnemyRadiusCollision_0 : f32,
    @align(16) EnemyRadiusRender_0 : f32,
    @align(4) MaxBullets_0 : u32,
    @align(8) MaxEnemies_0 : u32,
    @align(4) PlayerAccel_0 : f32,
    @align(16) PlayerBounce_0 : f32,
    @align(4) PlayerDecel_0 : f32,
    @align(8) PlayerInvulnTimer_0 : f32,
    @align(4) PlayerMaxHP_0 : u32,
    @align(16) PlayerMaxSpeed_0 : f32,
    @align(4) PlayerRadiusCollision_0 : f32,
    @align(8) PlayerRadiusRender_0 : f32,
    @align(4) PlayerShootDelay_0 : f32,
    @align(16) PlayerShotLifetime_0 : f32,
    @align(4) PlayerShotSpeed_0 : f32,
    @align(8) RenderSize_0 : vec2<u32>,
    @align(16) UFORotationSpeed_0 : f32,
    @align(4) UFOShootRate_0 : f32,
    @align(8) UFOShotLifetime_0 : f32,
    @align(4) UFOShotSpeed_0 : f32,
    @align(16) UFOSpeed_0 : f32,
    @align(4) _padding0_0 : f32,
    @align(8) _padding1_0 : f32,
    @align(4) _padding2_0 : f32,
};

@binding(12) @group(0) var<uniform> _Render_0CB : Struct_Render_0CB_std140_0;
@binding(11) @group(0) var _loadedTexture_6 : texture_2d<f32>;

@binding(5) @group(0) var _loadedTexture_0 : texture_2d<f32>;

@binding(14) @group(0) var linearWrapSampler : sampler;

@binding(6) @group(0) var _loadedTexture_1 : texture_2d_array<f32>;

@binding(13) @group(0) var linearClampSampler : sampler;

struct Struct_Enemy_std430_0
{
    @align(16) Type_0 : u32,
    @align(4) _padding0_1 : f32,
    @align(8) Pos_0 : vec2<f32>,
    @align(16) State_0 : u32,
    @align(4) StateTimer_0 : f32,
    @align(8) RNGSeed_1 : u32,
    @align(4) Rotation_1 : f32,
    @align(16) HP_1 : u32,
    @align(4) MaxHP_0 : u32,
    @align(8) _padding1_1 : f32,
    @align(4) _padding2_1 : f32,
    @align(16) Pad1_1 : vec3<f32>,
    @align(4) _padding3_0 : f32,
};

@binding(3) @group(0) var<storage, read> Enemies : array<Struct_Enemy_std430_0>;

@binding(10) @group(0) var _loadedTexture_5 : texture_2d<f32>;

@binding(7) @group(0) var _loadedTexture_2 : texture_2d<f32>;

struct Struct_Bullet_std430_0
{
    @align(8) Pos_1 : vec2<f32>,
    @align(8) Velocity_1 : vec2<f32>,
    @align(8) Lifetime_0 : f32,
    @align(4) State_1 : u32,
    @align(8) Pad1_2 : vec2<f32>,
};

@binding(2) @group(0) var<storage, read> Bullets : array<Struct_Bullet_std430_0>;

@binding(8) @group(0) var _loadedTexture_3 : texture_2d<f32>;

@binding(9) @group(0) var _loadedTexture_4 : texture_2d<f32>;

@binding(0) @group(0) var color : texture_storage_2d</*(color_format)*/, write>;

fn DrawBackground_0( uv_0 : vec2<f32>,  time_0 : f32) -> vec3<f32>
{
    var _S1 : vec2<f32> = vec2<f32>(0.5f);
    var _S2 : vec2<f32> = abs((uv_0 + vec2<f32>((time_0 * 0.03999999910593033f))) * _S1 % vec2<f32>(1.0f) - _S1) + _S1;
    return (textureSampleGrad((_loadedTexture_0), (linearWrapSampler), (_S2), (_S2 + vec2<f32>(1.0f, 0.0f) / vec2<f32>(_Render_0CB.RenderSize_0) - _S2), (_S2 + vec2<f32>(0.0f, 1.0f) / vec2<f32>(_Render_0CB.RenderSize_0) - _S2))).xyz;
}

fn DegreesToRadians_0( deg_0 : f32) -> f32
{
    return deg_0 * 3.14159274101257324f / 180.0f;
}

struct MapTileInfo_0
{
     imageID_0 : u32,
     rotation_0 : f32,
     tint_0 : vec4<f32>,
     intersectionType_0 : u32,
     spawnMonsterType_0 : u32,
};

fn GetMapTileInfo_0( mapValue_0 : u32,  hasLaser_0 : u32,  tileInfo_0 : ptr<function, MapTileInfo_0>)
{
    (*tileInfo_0).imageID_0 = u32(0);
    (*tileInfo_0).rotation_0 = 0.0f;
    (*tileInfo_0).tint_0 = vec4<f32>(1.0f, 1.0f, 1.0f, 1.0f);
    (*tileInfo_0).intersectionType_0 = u32(0);
    (*tileInfo_0).spawnMonsterType_0 = u32(0);
    switch(mapValue_0)
    {
    case u32(0), :
        {
            (*tileInfo_0).imageID_0 = u32(26);
            (*tileInfo_0).tint_0 = vec4<f32>(0.0f, 0.0f, 0.0f, 0.0f);
            break;
        }
    case u32(1), :
        {
            (*tileInfo_0).imageID_0 = u32(1);
            (*tileInfo_0).intersectionType_0 = u32(5);
            break;
        }
    case u32(2), :
        {
            (*tileInfo_0).imageID_0 = u32(0);
            (*tileInfo_0).intersectionType_0 = u32(1);
            (*tileInfo_0).rotation_0 = DegreesToRadians_0(270.0f);
            break;
        }
    case u32(3), :
        {
            (*tileInfo_0).imageID_0 = u32(0);
            (*tileInfo_0).intersectionType_0 = u32(2);
            (*tileInfo_0).rotation_0 = DegreesToRadians_0(180.0f);
            break;
        }
    case u32(4), :
        {
            (*tileInfo_0).imageID_0 = u32(0);
            (*tileInfo_0).intersectionType_0 = u32(3);
            (*tileInfo_0).rotation_0 = DegreesToRadians_0(90.0f);
            break;
        }
    case u32(5), :
        {
            (*tileInfo_0).imageID_0 = u32(0);
            (*tileInfo_0).intersectionType_0 = u32(4);
            (*tileInfo_0).rotation_0 = DegreesToRadians_0(0.0f);
            break;
        }
    case u32(7), :
        {
            (*tileInfo_0).imageID_0 = u32(14);
            (*tileInfo_0).intersectionType_0 = u32(6);
            break;
        }
    case u32(6), :
        {
            (*tileInfo_0).imageID_0 = u32(26);
            (*tileInfo_0).tint_0 = vec4<f32>(0.0f, 0.0f, 0.0f, 1.0f);
            (*tileInfo_0).intersectionType_0 = u32(7);
            break;
        }
    case u32(8), :
        {
            (*tileInfo_0).imageID_0 = u32(26);
            (*tileInfo_0).tint_0 = vec4<f32>(0.0f, 0.0f, 0.0f, 1.0f);
            (*tileInfo_0).intersectionType_0 = u32(0);
            break;
        }
    case u32(9), :
        {
            if(hasLaser_0 == u32(0))
            {
                (*tileInfo_0).imageID_0 = u32(27);
                (*tileInfo_0).intersectionType_0 = u32(8);
            }
            else
            {
                (*tileInfo_0).imageID_0 = u32(26);
                (*tileInfo_0).tint_0 = vec4<f32>(0.0f, 0.0f, 0.0f, 1.0f);
                (*tileInfo_0).intersectionType_0 = u32(0);
            }
            break;
        }
    case u32(10), :
        {
            (*tileInfo_0).spawnMonsterType_0 = u32(1);
            (*tileInfo_0).imageID_0 = u32(26);
            (*tileInfo_0).tint_0 = vec4<f32>(0.0f, 0.0f, 0.0f, 0.0f);
            break;
        }
    case u32(11), :
        {
            (*tileInfo_0).imageID_0 = u32(5);
            (*tileInfo_0).intersectionType_0 = u32(5);
            break;
        }
    case u32(12), :
        {
            (*tileInfo_0).imageID_0 = u32(18);
            (*tileInfo_0).intersectionType_0 = u32(1);
            (*tileInfo_0).rotation_0 = DegreesToRadians_0(270.0f);
            break;
        }
    case u32(13), :
        {
            (*tileInfo_0).imageID_0 = u32(18);
            (*tileInfo_0).intersectionType_0 = u32(2);
            (*tileInfo_0).rotation_0 = DegreesToRadians_0(180.0f);
            break;
        }
    case u32(14), :
        {
            (*tileInfo_0).imageID_0 = u32(18);
            (*tileInfo_0).intersectionType_0 = u32(3);
            (*tileInfo_0).rotation_0 = DegreesToRadians_0(90.0f);
            break;
        }
    case u32(15), :
        {
            (*tileInfo_0).imageID_0 = u32(18);
            (*tileInfo_0).intersectionType_0 = u32(4);
            (*tileInfo_0).rotation_0 = DegreesToRadians_0(0.0f);
            break;
        }
    case u32(16), :
        {
            (*tileInfo_0).imageID_0 = u32(13);
            (*tileInfo_0).intersectionType_0 = u32(6);
            break;
        }
    case u32(17), :
        {
            (*tileInfo_0).imageID_0 = u32(29);
            (*tileInfo_0).intersectionType_0 = u32(5);
            break;
        }
    case u32(18), :
        {
            (*tileInfo_0).imageID_0 = u32(30);
            (*tileInfo_0).intersectionType_0 = u32(9);
            break;
        }
    case default, :
        {
            (*tileInfo_0).imageID_0 = u32(26);
            (*tileInfo_0).tint_0 = vec4<f32>(1.0f, 0.0f, 1.0f, 1.0f);
            break;
        }
    }
    return;
}

fn RotateUV_0( uv_1 : vec2<f32>,  theta_0 : f32) -> vec2<f32>
{
    var _S3 : vec2<f32> = vec2<f32>(0.5f);
    var _S4 : vec2<f32> = uv_1 - _S3;
    var cosTheta_0 : f32 = cos(theta_0);
    var sinTheta_0 : f32 = sin(theta_0);
    var _S5 : f32 = _S4.x;
    var _S6 : f32 = _S4.y;
    return vec2<f32>(_S5 * cosTheta_0 - _S6 * sinTheta_0, _S5 * sinTheta_0 + _S6 * cosTheta_0) + _S3;
}

struct Struct_GameState_0
{
    @align(8) TileXY_0 : vec2<u32>,
    @align(8) HasLaser_0 : u32,
    @align(4) RNGSeed_0 : u32,
    @align(8) PosXY_0 : vec2<f32>,
    @align(8) Velocity_0 : vec2<f32>,
    @align(8) Rotation_0 : f32,
    @align(4) Time_0 : f32,
    @align(8) ShotTimer_0 : f32,
    @align(4) HP_0 : u32,
    @align(8) InvulnTimer_0 : f32,
    @align(4) ShowingDialog_0 : u32,
    @align(8) Pad1_0 : vec2<f32>,
};

fn DrawRoomTile_0( mapValue_1 : u32,  uv_2 : vec2<f32>,  lastColor_0 : vec3<f32>,  gs_0 : Struct_GameState_0) -> vec3<f32>
{
    var tileInfo_1 : MapTileInfo_0;
    GetMapTileInfo_0(mapValue_1, gs_0.HasLaser_0, &(tileInfo_1));
    const c_RoomTilesF_0 : vec2<f32> = vec2<f32>(vec2<u32>(u32(16), u32(11)));
    var _S7 : vec2<f32> = RotateUV_0(uv_2, tileInfo_1.rotation_0);
    var _S8 : vec3<f32> = vec3<f32>(_S7, f32(tileInfo_1.imageID_0));
    var texel_0 : vec4<f32> = (textureSampleGrad((_loadedTexture_1), (linearClampSampler), ((_S8)).xy, i32(((_S8)).z), (RotateUV_0(uv_2 + vec2<f32>(c_RoomTilesF_0.x, 0.0f) / vec2<f32>(_Render_0CB.RenderSize_0), tileInfo_1.rotation_0) - _S7), (RotateUV_0(uv_2 + vec2<f32>(0.0f, c_RoomTilesF_0.y) / vec2<f32>(_Render_0CB.RenderSize_0), tileInfo_1.rotation_0) - _S7))) * tileInfo_1.tint_0;
    return mix(lastColor_0, texel_0.xyz, vec3<f32>(texel_0.w));
}

fn DrawEnemies_0( pxTile_0 : vec2<f32>,  texel_1 : vec3<f32>) -> vec3<f32>
{
    var _S9 : vec3<f32> = texel_1;
    var i_0 : u32 = u32(0);
    for(;;)
    {
        if(i_0 < (_Render_0CB.MaxEnemies_0))
        {
        }
        else
        {
            break;
        }
        if((Enemies[i_0].Type_0) == u32(0))
        {
            i_0 = i_0 + u32(1);
            continue;
        }
        var uv_3 : vec2<f32> = (Enemies[i_0].Pos_0 - pxTile_0) / vec2<f32>(_Render_0CB.EnemyRadiusRender_0) + vec2<f32>(0.5f);
        var uv_4 : vec2<f32> = RotateUV_0(uv_3, Enemies[i_0].Rotation_1);
        var uvx_0 : vec2<f32> = RotateUV_0(uv_3 + vec2<f32>(1.0f, 0.0f) / vec2<f32>(_Render_0CB.RenderSize_0), Enemies[i_0].Rotation_1);
        var uvy_0 : vec2<f32> = RotateUV_0(uv_3 + vec2<f32>(0.0f, 1.0f) / vec2<f32>(_Render_0CB.RenderSize_0), Enemies[i_0].Rotation_1);
        var _S10 : vec3<f32>;
        switch(Enemies[i_0].Type_0)
        {
        case u32(1), :
            {
                if(all(uv_4 == (saturate(uv_4))))
                {
                    var hpPercent_0 : f32 = f32(Enemies[i_0].HP_1) / f32(Enemies[i_0].MaxHP_0);
                    var enemyColor_0 : vec4<f32> = (textureSampleGrad((_loadedTexture_5), (linearClampSampler), (uv_4), (uvx_0 - uv_4), (uvy_0 - uv_4)));
                    _S10 = mix(_S9, enemyColor_0.xyz * vec3<f32>(1.0f, hpPercent_0, hpPercent_0), vec3<f32>(enemyColor_0.w));
                }
                else
                {
                    _S10 = _S9;
                }
                break;
            }
        case default, :
            {
                _S10 = _S9;
                break;
            }
        }
        _S9 = _S10;
        i_0 = i_0 + u32(1);
    }
    return _S9;
}

fn DrawPlayer_0( pxTile_1 : vec2<f32>,  gs_1 : Struct_GameState_0,  lastColor_1 : vec3<f32>) -> vec3<f32>
{
    var uv_5 : vec2<f32> = (gs_1.PosXY_0 - pxTile_1) / vec2<f32>(_Render_0CB.PlayerRadiusRender_0) + vec2<f32>(0.5f);
    var uv_6 : vec2<f32> = RotateUV_0(uv_5, gs_1.Rotation_0);
    var uvx_1 : vec2<f32> = RotateUV_0(uv_5 + vec2<f32>(1.0f, 0.0f) / vec2<f32>(_Render_0CB.RenderSize_0), gs_1.Rotation_0);
    var uvy_1 : vec2<f32> = RotateUV_0(uv_5 + vec2<f32>(0.0f, 1.0f) / vec2<f32>(_Render_0CB.RenderSize_0), gs_1.Rotation_0);
    if(all(uv_6 == (saturate(uv_6))))
    {
        var hpPercent_1 : f32 = f32(gs_1.HP_0) / f32(_Render_0CB.PlayerMaxHP_0);
        var tint_1 : vec4<f32> = vec4<f32>(1.0f, hpPercent_1, hpPercent_1, 1.0f);
        if((gs_1.InvulnTimer_0) > 0.0f)
        {
            tint_1[i32(3)] = (sin(gs_1.InvulnTimer_0 * 2.0f * 3.14159274101257324f * 4.0f) * 0.5f + 0.5f) * 0.5f + 0.25f;
        }
        var texel_2 : vec4<f32> = (textureSampleGrad((_loadedTexture_2), (linearClampSampler), (uv_6), (uvx_1 - uv_6), (uvy_1 - uv_6)));
        return mix(lastColor_1, texel_2.xyz * tint_1.xyz, vec3<f32>((texel_2.w * tint_1.w)));
    }
    return lastColor_1;
}

fn DrawBullets_0( pxTile_2 : vec2<f32>,  texel_3 : vec3<f32>) -> vec3<f32>
{
    var _S11 : vec3<f32> = texel_3;
    var i_1 : u32 = u32(0);
    for(;;)
    {
        if(i_1 < (_Render_0CB.MaxBullets_0))
        {
        }
        else
        {
            break;
        }
        if((Bullets[i_1].State_1) == u32(0))
        {
            i_1 = i_1 + u32(1);
            continue;
        }
        var tint_2 : vec4<f32>;
        if((Bullets[i_1].State_1) == u32(1))
        {
            tint_2 = vec4<f32>(1.0f, 1.0f, 0.0f, 1.0f);
        }
        else
        {
            tint_2 = vec4<f32>(1.0f, 0.0f, 0.0f, 1.0f);
        }
        var uv_7 : vec2<f32> = (Bullets[i_1].Pos_1 - pxTile_2) / vec2<f32>(_Render_0CB.BulletRadiusRender_0) + vec2<f32>(0.5f);
        var uvx_2 : vec2<f32> = uv_7 + vec2<f32>(1.0f, 0.0f) / vec2<f32>(_Render_0CB.RenderSize_0);
        var uvy_2 : vec2<f32> = uv_7 + vec2<f32>(0.0f, 1.0f) / vec2<f32>(_Render_0CB.RenderSize_0);
        var _S12 : vec3<f32>;
        if(all(uv_7 == (saturate(uv_7))))
        {
            var _S13 : vec3<f32> = vec3<f32>(uv_7, 28.0f);
            var bulletColor_0 : vec4<f32> = (textureSampleGrad((_loadedTexture_1), (linearClampSampler), ((_S13)).xy, i32(((_S13)).z), (uvx_2 - uv_7), (uvy_2 - uv_7))) * tint_2;
            _S12 = mix(_S11, bulletColor_0.xyz, vec3<f32>(bulletColor_0.w));
        }
        else
        {
            _S12 = _S11;
        }
        _S11 = _S12;
        i_1 = i_1 + u32(1);
    }
    return _S11;
}

fn DrawMinimap_0( px_0 : vec2<u32>,  roomTile_0 : vec2<u32>,  texel_4 : vec3<f32>) -> vec3<f32>
{
    var relpx_0 : vec2<i32> = vec2<i32>(px_0) - vec2<i32>(i32(20), i32(10));
    var _S14 : bool;
    if(any(relpx_0 < vec2<i32>(i32(0))))
    {
        _S14 = true;
    }
    else
    {
        _S14 = any(relpx_0 >= vec2<i32>(i32(128), i32(64)));
    }
    if(_S14)
    {
        return texel_4;
    }
    var _S15 : vec3<f32> = mix(texel_4, vec3<f32>(0.40000000596046448f, 0.40000000596046448f, 0.40000000596046448f), vec3<f32>(0.75f));
    var _S16 : vec2<u32> = vec2<u32>(floor(vec2<f32>(relpx_0) * vec2<f32>(vec2<i32>(i32(16), i32(8))) / vec2<f32>(vec2<i32>(i32(128), i32(64)))));
    var pxTile_3 : vec2<u32> = _S16;
    const _S17 : vec2<u32> = vec2<u32>(vec2<i32>(i32(16), i32(8)));
    var _S18 : vec2<u32> = _S16 % _S17;
    pxTile_3 = _S18;
    pxTile_3[i32(1)] = u32(8) - _S18.y - u32(1);
    var _S19 : vec2<u32> = pxTile_3;
    var _S20 : vec2<u32> = roomTile_0 % _S17;
    var _S21 : vec3<f32>;
    if(all(_S19 == _S20))
    {
        _S21 = vec3<f32>(0.0f, 1.0f, 0.0f);
    }
    else
    {
        _S21 = _S15;
    }
    return _S21;
}

fn DrawHealthbar_0( px_1 : vec2<u32>,  gs_2 : Struct_GameState_0,  texel_5 : vec3<f32>) -> vec3<f32>
{
    var _S22 : vec2<i32> = vec2<i32>(px_1);
    var _S23 : i32 = i32(_Render_0CB.RenderSize_0.x - u32(256) - u32(20));
    var _S24 : i32 = i32(10);
    var relpx_1 : vec2<i32> = _S22 - vec2<i32>(_S23, _S24);
    var _S25 : bool;
    if(any(relpx_1 < vec2<i32>(i32(0))))
    {
        _S25 = true;
    }
    else
    {
        _S25 = any(relpx_1 >= vec2<i32>(i32(256), i32(32)));
    }
    if(_S25)
    {
        return texel_5;
    }
    var _S26 : vec3<f32> = mix(texel_5, vec3<f32>(0.40000000596046448f, 0.40000000596046448f, 0.40000000596046448f), vec3<f32>(0.75f));
    var _S27 : vec3<f32>;
    if((f32(relpx_1.x) / 256.0f) < (f32(gs_2.HP_0) / f32(_Render_0CB.PlayerMaxHP_0)))
    {
        _S27 = vec3<f32>(1.0f, 0.0f, 0.0f);
    }
    else
    {
        _S27 = _S26;
    }
    return _S27;
}

fn DrawDialog_0( px_2 : vec2<u32>,  gs_3 : Struct_GameState_0,  texel_6 : vec3<f32>) -> vec3<f32>
{
    if((gs_3.ShowingDialog_0) == u32(0))
    {
        return texel_6;
    }
    var _S28 : vec3<f32> = mix(texel_6, vec3<f32>(0.0f, 0.0f, 0.0f), vec3<f32>(0.75f));
    var imageSize_0 : vec2<u32> = vec2<u32>(u32(100), u32(100));
    var _S29 : bool = (gs_3.ShowingDialog_0) == u32(1);
    if(_S29)
    {
        var _S30 : u32 = imageSize_0[i32(0)];
        var _S31 : u32 = imageSize_0[i32(1)];
        {var dim = textureDimensions((_loadedTexture_3));((_S30)) = dim.x;((_S31)) = dim.y;};
        imageSize_0[i32(0)] = _S30;
        imageSize_0[i32(1)] = _S31;
    }
    else
    {
        if((gs_3.ShowingDialog_0) == u32(2))
        {
            var _S32 : u32 = imageSize_0[i32(0)];
            var _S33 : u32 = imageSize_0[i32(1)];
            {var dim = textureDimensions((_loadedTexture_4));((_S32)) = dim.x;((_S33)) = dim.y;};
            imageSize_0[i32(0)] = _S32;
            imageSize_0[i32(1)] = _S33;
        }
    }
    var dialogPos_0 : vec2<i32> = (vec2<i32>(_Render_0CB.RenderSize_0) - vec2<i32>(imageSize_0)) / vec2<i32>(i32(2));
    var relpx_2 : vec2<i32> = vec2<i32>(px_2) - dialogPos_0;
    var _S34 : bool;
    if(any(relpx_2 < vec2<i32>(i32(0))))
    {
        _S34 = true;
    }
    else
    {
        _S34 = any(vec2<u32>(relpx_2) >= imageSize_0);
    }
    if(_S34)
    {
        return _S28;
    }
    var uv_8 : vec2<f32> = vec2<f32>(relpx_2) / vec2<f32>(imageSize_0);
    var uvx_3 : vec2<f32> = uv_8 + vec2<f32>(1.0f, 0.0f) / vec2<f32>(_Render_0CB.RenderSize_0);
    var uvy_3 : vec2<f32> = uv_8 + vec2<f32>(0.0f, 1.0f) / vec2<f32>(_Render_0CB.RenderSize_0);
    const _S35 : vec4<f32> = vec4<f32>(0.0f, 0.0f, 0.0f, 1.0f);
    var texPxColor_0 : vec4<f32>;
    if(_S29)
    {
        texPxColor_0 = (textureSampleGrad((_loadedTexture_3), (linearClampSampler), (uv_8), (uvx_3 - uv_8), (uvy_3 - uv_8)));
    }
    else
    {
        if((gs_3.ShowingDialog_0) == u32(2))
        {
            texPxColor_0 = (textureSampleGrad((_loadedTexture_4), (linearClampSampler), (uv_8), (uvx_3 - uv_8), (uvy_3 - uv_8)));
        }
        else
        {
            texPxColor_0 = _S35;
        }
    }
    return mix(_S28, texPxColor_0.xyz, vec3<f32>(texPxColor_0.w));
}

fn LinearToSRGB_0( linearCol_0 : vec3<f32>) -> vec3<f32>
{
    var sRGBLo_0 : vec3<f32> = linearCol_0 * vec3<f32>(12.92000007629394531f);
    var sRGBHi_0 : vec3<f32> = pow(abs(linearCol_0), vec3<f32>(0.4166666567325592f, 0.4166666567325592f, 0.4166666567325592f)) * vec3<f32>(1.0549999475479126f) - vec3<f32>(0.05499999970197678f);
    var sRGB_0 : vec3<f32>;
    var _S36 : f32;
    if((linearCol_0.x) <= 0.00313080009073019f)
    {
        _S36 = sRGBLo_0.x;
    }
    else
    {
        _S36 = sRGBHi_0.x;
    }
    sRGB_0[i32(0)] = _S36;
    if((linearCol_0.y) <= 0.00313080009073019f)
    {
        _S36 = sRGBLo_0.y;
    }
    else
    {
        _S36 = sRGBHi_0.y;
    }
    sRGB_0[i32(1)] = _S36;
    if((linearCol_0.z) <= 0.00313080009073019f)
    {
        _S36 = sRGBLo_0.z;
    }
    else
    {
        _S36 = sRGBHi_0.z;
    }
    sRGB_0[i32(2)] = _S36;
    return sRGB_0;
}

@compute
@workgroup_size(8, 8, 1)
fn mainRender(@builtin(global_invocation_id) DTid_0 : vec3<u32>)
{
    var _S37 : Struct_GameState_0 = Struct_GameState_0( gameState[i32(0)].TileXY_0, gameState[i32(0)].HasLaser_0, gameState[i32(0)].RNGSeed_0, gameState[i32(0)].PosXY_0, gameState[i32(0)].Velocity_0, gameState[i32(0)].Rotation_0, gameState[i32(0)].Time_0, gameState[i32(0)].ShotTimer_0, gameState[i32(0)].HP_0, gameState[i32(0)].InvulnTimer_0, gameState[i32(0)].ShowingDialog_0, gameState[i32(0)].Pad1_0 );
    var px_3 : vec2<u32> = DTid_0.xy;
    var _S38 : vec2<f32> = vec2<f32>(px_3);
    var screenUV_0 : vec2<f32> = _S38 / vec2<f32>(_Render_0CB.RenderSize_0);
    var tilexyF_0 : vec2<f32> = _S38 * vec2<f32>(vec2<u32>(u32(16), u32(11))) / vec2<f32>(_Render_0CB.RenderSize_0);
    var tileuv_0 : vec2<f32> = fract(tilexyF_0);
    var tilexy_0 : vec2<f32> = floor(tilexyF_0);
    var _S39 : vec2<u32> = gameState[i32(0)].TileXY_0;
    var tileCoord_0 : vec2<u32> = gameState[i32(0)].TileXY_0;
    tileCoord_0[i32(1)] = u32(16) - _S39.y - u32(1);
    var _S40 : vec3<i32> = vec3<i32>(vec3<u32>(tileCoord_0 * vec2<u32>(u32(16), u32(11)) + vec2<u32>(tilexy_0), u32(0)));
    var _S41 : vec3<f32> = DrawMinimap_0(px_3, _S39, DrawBullets_0(tilexyF_0, DrawPlayer_0(tilexyF_0, _S37, DrawEnemies_0(tilexyF_0, DrawRoomTile_0(u32(((textureLoad((_loadedTexture_6), ((_S40)).xy, ((_S40)).z)) * vec4<f32>(255.0f)).x), tileuv_0, DrawBackground_0(screenUV_0, gameState[i32(0)].Time_0), _S37)))));
    var _S42 : vec3<f32> = DrawHealthbar_0(px_3, _S37, _S41);
    var texel_7 : vec3<f32> = _S42;
    var _S43 : vec3<f32> = mix(_S42.xyz, vec3<f32>(1.0f, 0.0f, 0.0f), vec3<f32>((pow(saturate(length(screenUV_0 * vec2<f32>(2.0f) - vec2<f32>(1.0f))), 2.0f) * 0.5f * (1.0f - pow(saturate(f32(gameState[i32(0)].HP_0) / f32(_Render_0CB.PlayerMaxHP_0)), 0.25f)))));
    texel_7.x = _S43.x;
    texel_7.y = _S43.y;
    texel_7.z = _S43.z;
    var _S44 : vec3<f32> = DrawDialog_0(px_3, _S37, texel_7);
    texel_7 = _S44;
    textureStore((color), (px_3), (vec4<f32>(LinearToSRGB_0(_S44), 1.0f)));
    return;
}

`;

// Shader code for Compute shader "Simulate_0", node "Simulate"
static ShaderCode_Simulate_Simulate_0 = `
struct Struct_GameState_std430_0
{
    @align(8) TileXY_0 : vec2<u32>,
    @align(8) HasLaser_0 : u32,
    @align(4) RNGSeed_0 : u32,
    @align(8) PosXY_0 : vec2<f32>,
    @align(8) Velocity_0 : vec2<f32>,
    @align(8) Rotation_0 : f32,
    @align(4) Time_0 : f32,
    @align(8) ShotTimer_0 : f32,
    @align(4) HP_0 : u32,
    @align(8) InvulnTimer_0 : f32,
    @align(4) ShowingDialog_0 : u32,
    @align(8) Pad1_0 : vec2<f32>,
};

@binding(0) @group(0) var<storage, read_write> gameState : array<Struct_GameState_std430_0>;

struct Struct_Simulate_0CB_std140_0
{
    @align(16) BulletBounce_0 : f32,
    @align(4) BulletRadiusCollision_0 : f32,
    @align(8) BulletRadiusRender_0 : f32,
    @align(4) EnemyRadiusCollision_0 : f32,
    @align(16) EnemyRadiusRender_0 : f32,
    @align(4) FrameIndex_0 : u32,
    @align(8) MaxBullets_0 : u32,
    @align(4) MaxEnemies_0 : u32,
    @align(16) MouseState_0 : vec4<f32>,
    @align(16) PlayerAccel_0 : f32,
    @align(4) PlayerBounce_0 : f32,
    @align(8) PlayerDecel_0 : f32,
    @align(4) PlayerInvulnTimer_0 : f32,
    @align(16) PlayerMaxHP_0 : u32,
    @align(4) PlayerMaxSpeed_0 : f32,
    @align(8) PlayerRadiusCollision_0 : f32,
    @align(4) PlayerRadiusRender_0 : f32,
    @align(16) PlayerShootDelay_0 : f32,
    @align(4) PlayerShotLifetime_0 : f32,
    @align(8) PlayerShotSpeed_0 : f32,
    @align(4) _padding0_0 : f32,
    @align(16) RenderSize_0 : vec2<u32>,
    @align(8) UFORotationSpeed_0 : f32,
    @align(4) UFOShootRate_0 : f32,
    @align(16) UFOShotLifetime_0 : f32,
    @align(4) UFOShotSpeed_0 : f32,
    @align(8) UFOSpeed_0 : f32,
    @align(4) UnstickDown_0 : u32,
    @align(16) UnstickLeft_0 : u32,
    @align(4) UnstickRight_0 : u32,
    @align(8) UnstickUp_0 : u32,
    @align(4) iTimeDelta_0 : f32,
};

@binding(5) @group(0) var<uniform> _Simulate_0CB : Struct_Simulate_0CB_std140_0;
struct Struct_Bullet_std430_0
{
    @align(8) Pos_0 : vec2<f32>,
    @align(8) Velocity_1 : vec2<f32>,
    @align(8) Lifetime_0 : f32,
    @align(4) State_0 : u32,
    @align(8) Pad1_1 : vec2<f32>,
};

@binding(2) @group(0) var<storage, read_write> Bullets : array<Struct_Bullet_std430_0>;

struct Struct_Enemy_std430_0
{
    @align(16) Type_0 : u32,
    @align(4) _padding0_1 : f32,
    @align(8) Pos_1 : vec2<f32>,
    @align(16) State_1 : u32,
    @align(4) StateTimer_0 : f32,
    @align(8) RNGSeed_1 : u32,
    @align(4) Rotation_1 : f32,
    @align(16) HP_1 : u32,
    @align(4) MaxHP_0 : u32,
    @align(8) _padding1_0 : f32,
    @align(4) _padding2_0 : f32,
    @align(16) Pad1_2 : vec3<f32>,
    @align(4) _padding3_0 : f32,
};

@binding(3) @group(0) var<storage, read_write> Enemies : array<Struct_Enemy_std430_0>;

@binding(4) @group(0) var _loadedTexture_6 : texture_2d<f32>;

@binding(1) @group(0) var<storage, read> Keys : array<u32>;

fn HashPCG_0( val_0 : ptr<function, u32>) -> u32
{
    var state_0 : u32 = (*val_0) * u32(747796405) + u32(2891336453);
    var word_0 : u32 = ((((state_0 >> ((((state_0 >> (u32(28)))) + u32(4))))) ^ (state_0))) * u32(277803737);
    (*val_0) = state_0;
    return (((word_0 >> (u32(22)))) ^ (word_0));
}

fn HashPCGConst_0( val_1 : u32) -> u32
{
    var temp_0 : u32 = val_1;
    var _S1 : u32 = HashPCG_0(&(temp_0));
    return _S1;
}

fn HashInit_0( seed_0 : vec3<u32>) -> u32
{
    return HashPCGConst_0(seed_0.x + HashPCGConst_0(seed_0.y + HashPCGConst_0(seed_0.z)));
}

fn ClearBullets_0()
{
    var i_0 : u32 = u32(0);
    for(;;)
    {
        if(i_0 < (_Simulate_0CB.MaxBullets_0))
        {
        }
        else
        {
            break;
        }
        Bullets[i_0].State_0 = u32(0);
        i_0 = i_0 + u32(1);
    }
    return;
}

fn DegreesToRadians_0( deg_0 : f32) -> f32
{
    return deg_0 * 3.14159274101257324f / 180.0f;
}

struct MapTileInfo_0
{
     imageID_0 : u32,
     rotation_0 : f32,
     tint_0 : vec4<f32>,
     intersectionType_0 : u32,
     spawnMonsterType_0 : u32,
};

fn GetMapTileInfo_0( mapValue_0 : u32,  hasLaser_0 : u32,  tileInfo_0 : ptr<function, MapTileInfo_0>)
{
    (*tileInfo_0).imageID_0 = u32(0);
    (*tileInfo_0).rotation_0 = 0.0f;
    (*tileInfo_0).tint_0 = vec4<f32>(1.0f, 1.0f, 1.0f, 1.0f);
    (*tileInfo_0).intersectionType_0 = u32(0);
    (*tileInfo_0).spawnMonsterType_0 = u32(0);
    switch(mapValue_0)
    {
    case u32(0), :
        {
            (*tileInfo_0).imageID_0 = u32(26);
            (*tileInfo_0).tint_0 = vec4<f32>(0.0f, 0.0f, 0.0f, 0.0f);
            break;
        }
    case u32(1), :
        {
            (*tileInfo_0).imageID_0 = u32(1);
            (*tileInfo_0).intersectionType_0 = u32(5);
            break;
        }
    case u32(2), :
        {
            (*tileInfo_0).imageID_0 = u32(0);
            (*tileInfo_0).intersectionType_0 = u32(1);
            (*tileInfo_0).rotation_0 = DegreesToRadians_0(270.0f);
            break;
        }
    case u32(3), :
        {
            (*tileInfo_0).imageID_0 = u32(0);
            (*tileInfo_0).intersectionType_0 = u32(2);
            (*tileInfo_0).rotation_0 = DegreesToRadians_0(180.0f);
            break;
        }
    case u32(4), :
        {
            (*tileInfo_0).imageID_0 = u32(0);
            (*tileInfo_0).intersectionType_0 = u32(3);
            (*tileInfo_0).rotation_0 = DegreesToRadians_0(90.0f);
            break;
        }
    case u32(5), :
        {
            (*tileInfo_0).imageID_0 = u32(0);
            (*tileInfo_0).intersectionType_0 = u32(4);
            (*tileInfo_0).rotation_0 = DegreesToRadians_0(0.0f);
            break;
        }
    case u32(7), :
        {
            (*tileInfo_0).imageID_0 = u32(14);
            (*tileInfo_0).intersectionType_0 = u32(6);
            break;
        }
    case u32(6), :
        {
            (*tileInfo_0).imageID_0 = u32(26);
            (*tileInfo_0).tint_0 = vec4<f32>(0.0f, 0.0f, 0.0f, 1.0f);
            (*tileInfo_0).intersectionType_0 = u32(7);
            break;
        }
    case u32(8), :
        {
            (*tileInfo_0).imageID_0 = u32(26);
            (*tileInfo_0).tint_0 = vec4<f32>(0.0f, 0.0f, 0.0f, 1.0f);
            (*tileInfo_0).intersectionType_0 = u32(0);
            break;
        }
    case u32(9), :
        {
            if(hasLaser_0 == u32(0))
            {
                (*tileInfo_0).imageID_0 = u32(27);
                (*tileInfo_0).intersectionType_0 = u32(8);
            }
            else
            {
                (*tileInfo_0).imageID_0 = u32(26);
                (*tileInfo_0).tint_0 = vec4<f32>(0.0f, 0.0f, 0.0f, 1.0f);
                (*tileInfo_0).intersectionType_0 = u32(0);
            }
            break;
        }
    case u32(10), :
        {
            (*tileInfo_0).spawnMonsterType_0 = u32(1);
            (*tileInfo_0).imageID_0 = u32(26);
            (*tileInfo_0).tint_0 = vec4<f32>(0.0f, 0.0f, 0.0f, 0.0f);
            break;
        }
    case u32(11), :
        {
            (*tileInfo_0).imageID_0 = u32(5);
            (*tileInfo_0).intersectionType_0 = u32(5);
            break;
        }
    case u32(12), :
        {
            (*tileInfo_0).imageID_0 = u32(18);
            (*tileInfo_0).intersectionType_0 = u32(1);
            (*tileInfo_0).rotation_0 = DegreesToRadians_0(270.0f);
            break;
        }
    case u32(13), :
        {
            (*tileInfo_0).imageID_0 = u32(18);
            (*tileInfo_0).intersectionType_0 = u32(2);
            (*tileInfo_0).rotation_0 = DegreesToRadians_0(180.0f);
            break;
        }
    case u32(14), :
        {
            (*tileInfo_0).imageID_0 = u32(18);
            (*tileInfo_0).intersectionType_0 = u32(3);
            (*tileInfo_0).rotation_0 = DegreesToRadians_0(90.0f);
            break;
        }
    case u32(15), :
        {
            (*tileInfo_0).imageID_0 = u32(18);
            (*tileInfo_0).intersectionType_0 = u32(4);
            (*tileInfo_0).rotation_0 = DegreesToRadians_0(0.0f);
            break;
        }
    case u32(16), :
        {
            (*tileInfo_0).imageID_0 = u32(13);
            (*tileInfo_0).intersectionType_0 = u32(6);
            break;
        }
    case u32(17), :
        {
            (*tileInfo_0).imageID_0 = u32(29);
            (*tileInfo_0).intersectionType_0 = u32(5);
            break;
        }
    case u32(18), :
        {
            (*tileInfo_0).imageID_0 = u32(30);
            (*tileInfo_0).intersectionType_0 = u32(9);
            break;
        }
    case default, :
        {
            (*tileInfo_0).imageID_0 = u32(26);
            (*tileInfo_0).tint_0 = vec4<f32>(1.0f, 0.0f, 1.0f, 1.0f);
            break;
        }
    }
    return;
}

struct Struct_GameState_0
{
    @align(8) TileXY_0 : vec2<u32>,
    @align(8) HasLaser_0 : u32,
    @align(4) RNGSeed_0 : u32,
    @align(8) PosXY_0 : vec2<f32>,
    @align(8) Velocity_0 : vec2<f32>,
    @align(8) Rotation_0 : f32,
    @align(4) Time_0 : f32,
    @align(8) ShotTimer_0 : f32,
    @align(4) HP_0 : u32,
    @align(8) InvulnTimer_0 : f32,
    @align(4) ShowingDialog_0 : u32,
    @align(8) Pad1_0 : vec2<f32>,
};

fn SpawnEnemies_0( gs_0 : ptr<function, Struct_GameState_0>)
{
    var i_1 : u32 = u32(0);
    for(;;)
    {
        if(i_1 < (_Simulate_0CB.MaxEnemies_0))
        {
        }
        else
        {
            break;
        }
        Enemies[i_1].Type_0 = u32(0);
        i_1 = i_1 + u32(1);
    }
    var tileCoord_0 : vec2<u32> = (*gs_0).TileXY_0;
    tileCoord_0[i32(1)] = u32(16) - (*gs_0).TileXY_0.y - u32(1);
    var _S2 : vec2<u32> = tileCoord_0 * vec2<u32>(u32(16), u32(11));
    var iy_0 : i32 = i32(0);
    var nextEnemyIndex_0 : u32 = u32(0);
    for(;;)
    {
        var _S3 : u32 = u32(iy_0);
        if(_S3 < u32(11))
        {
        }
        else
        {
            break;
        }
        var ix_0 : i32 = i32(0);
        var nextEnemyIndex_1 : u32 = nextEnemyIndex_0;
        for(;;)
        {
            var _S4 : u32 = u32(ix_0);
            if(_S4 < u32(16))
            {
            }
            else
            {
                break;
            }
            var _S5 : vec3<i32> = vec3<i32>(vec3<u32>(_S2 + vec2<u32>(_S4, _S3), u32(0)));
            var tileInfo_1 : MapTileInfo_0;
            GetMapTileInfo_0(u32(((textureLoad((_loadedTexture_6), ((_S5)).xy, ((_S5)).z)) * vec4<f32>(255.0f)).x), (*gs_0).HasLaser_0, &(tileInfo_1));
            if((tileInfo_1.spawnMonsterType_0) == u32(0))
            {
                ix_0 = ix_0 + i32(1);
                continue;
            }
            Enemies[nextEnemyIndex_1].Type_0 = tileInfo_1.spawnMonsterType_0;
            Enemies[nextEnemyIndex_1].Pos_1 = vec2<f32>(f32(ix_0), f32(iy_0)) + vec2<f32>(0.5f);
            Enemies[nextEnemyIndex_1].State_1 = u32(0);
            Enemies[nextEnemyIndex_1].StateTimer_0 = -1.0f;
            var _S6 : u32 = (*gs_0).RNGSeed_0;
            var _S7 : u32 = HashPCG_0(&(_S6));
            (*gs_0).RNGSeed_0 = _S6;
            Enemies[nextEnemyIndex_1].RNGSeed_1 = _S7;
            Enemies[nextEnemyIndex_1].Rotation_1 = 0.0f;
            Enemies[nextEnemyIndex_1].HP_1 = u32(1);
            Enemies[nextEnemyIndex_1].MaxHP_0 = u32(1);
            nextEnemyIndex_1 = nextEnemyIndex_1 + u32(1);
            ix_0 = ix_0 + i32(1);
        }
        iy_0 = iy_0 + i32(1);
        nextEnemyIndex_0 = nextEnemyIndex_1;
    }
    return;
}

fn OnNewRoomEntered_0( gs_1 : ptr<function, Struct_GameState_0>)
{
    ClearBullets_0();
    SpawnEnemies_0(&((*gs_1)));
    return;
}

fn Initialize_0( gs_2 : ptr<function, Struct_GameState_0>)
{
    (*gs_2).TileXY_0 = vec2<u32>(u32(7), u32(0));
    (*gs_2).HasLaser_0 = u32(0);
    (*gs_2).PosXY_0 = vec2<f32>(vec2<u32>(u32(16), u32(11))) / vec2<f32>(2.0f);
    (*gs_2).Velocity_0 = vec2<f32>(0.0f, 0.0f);
    (*gs_2).Rotation_0 = 0.0f;
    (*gs_2).Time_0 = 0.0f;
    (*gs_2).ShotTimer_0 = 0.0f;
    (*gs_2).RNGSeed_0 = HashInit_0(vec3<u32>(u32(51966), u32(48879), u32(4919)));
    (*gs_2).HP_0 = _Simulate_0CB.PlayerMaxHP_0;
    (*gs_2).InvulnTimer_0 = 0.0f;
    (*gs_2).ShowingDialog_0 = u32(1);
    OnNewRoomEntered_0(&((*gs_2)));
    return;
}

fn KeyPressed_0( key_0 : u32) -> bool
{
    return Keys[key_0] != u32(0);
}

fn TileAABB_0( p_0 : vec2<f32>,  radius_0 : f32) -> vec4<i32>
{
    var _S8 : vec2<f32> = vec2<f32>(radius_0);
    return vec4<i32>(vec2<i32>(floor(p_0 - _S8)), vec2<i32>(ceil(p_0 + _S8)));
}

fn combineAABB_0( a_0 : vec4<i32>,  b_0 : vec4<i32>) -> vec4<i32>
{
    return vec4<i32>(min(a_0.x, b_0.x), min(a_0.y, b_0.y), max(a_0.z, b_0.z), max(a_0.w, b_0.w));
}

fn RayVsDisk_0( rayOrig_0 : vec2<f32>,  rayDir_0 : vec2<f32>,  circleOrig_0 : vec2<f32>,  circleRadius_0 : f32,  hitT_0 : ptr<function, f32>,  hitNormal_0 : ptr<function, vec2<f32>>,  hitPenetration_0 : ptr<function, f32>) -> bool
{
    (*hitT_0) = 0.0f;
    (*hitNormal_0) = vec2<f32>(0.0f, 0.0f);
    (*hitPenetration_0) = 0.0f;
    var L_0 : vec2<f32> = rayOrig_0 - circleOrig_0;
    var b_1 : f32 = 2.0f * dot(rayDir_0, L_0);
    var c_0 : f32 = dot(L_0, L_0) - circleRadius_0 * circleRadius_0;
    if(c_0 <= 0.0f)
    {
        (*hitT_0) = 0.0f;
        (*hitNormal_0) = normalize(L_0);
        (*hitPenetration_0) = circleRadius_0 - length(L_0);
        return true;
    }
    var discr_0 : f32 = b_1 * b_1 - 4.0f * c_0;
    if(discr_0 < 0.0f)
    {
        return false;
    }
    var sqrtDiscr_0 : f32 = sqrt(discr_0);
    var _S9 : f32 = - b_1;
    var ret1_0 : f32 = (_S9 - sqrtDiscr_0) / 2.0f;
    var ret2_0 : f32 = (_S9 + sqrtDiscr_0) / 2.0f;
    var _S10 : bool;
    if(ret1_0 < 0.0f)
    {
        _S10 = ret2_0 < 0.0f;
    }
    else
    {
        _S10 = false;
    }
    if(_S10)
    {
        return false;
    }
    var _S11 : f32;
    if(ret1_0 >= 0.0f)
    {
        _S11 = ret1_0;
    }
    else
    {
        _S11 = ret2_0;
    }
    (*hitT_0) = _S11;
    (*hitNormal_0) = normalize(rayOrig_0 + rayDir_0 * vec2<f32>(_S11) - circleOrig_0);
    (*hitPenetration_0) = 0.0f;
    return true;
}

fn RayVsOffsetSegment_0( rayOrig_1 : vec2<f32>,  rayDir_1 : vec2<f32>,  segA_0 : vec2<f32>,  segB_0 : vec2<f32>,  segNormal_0 : vec2<f32>,  offset_0 : f32,  allowBehind_0 : bool,  hitT_1 : ptr<function, f32>,  hitNormal_1 : ptr<function, vec2<f32>>,  hitPenetration_1 : ptr<function, f32>) -> bool
{
    (*hitT_1) = 0.0f;
    (*hitNormal_1) = vec2<f32>(0.0f, 0.0f);
    (*hitPenetration_1) = 0.0f;
    var segDelta_0 : vec2<f32> = segB_0 - segA_0;
    var segLen_0 : f32 = length(segDelta_0);
    var segDir_0 : vec2<f32> = segDelta_0 / vec2<f32>(segLen_0);
    var rel_0 : vec2<f32> = rayOrig_1 - segA_0;
    var dist_0 : f32 = dot(rel_0, segNormal_0);
    var along_0 : f32 = dot(rel_0, segDir_0);
    var _S12 : bool;
    if(dist_0 < offset_0)
    {
        if(dist_0 < 0.0f)
        {
            _S12 = !allowBehind_0;
        }
        else
        {
            _S12 = false;
        }
        if(_S12)
        {
            _S12 = true;
        }
        else
        {
            _S12 = along_0 < 0.0f;
        }
        if(_S12)
        {
            _S12 = true;
        }
        else
        {
            _S12 = along_0 > segLen_0;
        }
        if(_S12)
        {
            return false;
        }
        (*hitT_1) = 0.0f;
        (*hitNormal_1) = segNormal_0;
        (*hitPenetration_1) = offset_0 - dist_0;
        return true;
    }
    var denom_0 : f32 = dot(rayDir_1, segNormal_0);
    if(denom_0 >= 0.0f)
    {
        return false;
    }
    var t_0 : f32 = (offset_0 - dist_0) / denom_0;
    var hitAlong_0 : f32 = along_0 + t_0 * dot(rayDir_1, segDir_0);
    if(hitAlong_0 < 0.0f)
    {
        _S12 = true;
    }
    else
    {
        _S12 = hitAlong_0 > segLen_0;
    }
    if(_S12)
    {
        return false;
    }
    (*hitT_1) = t_0;
    (*hitNormal_1) = segNormal_0;
    return true;
}

fn MergeHit_0( t_1 : f32,  n_0 : vec2<f32>,  pen_0 : f32,  hit_0 : ptr<function, bool>,  hitT_2 : ptr<function, f32>,  hitNormal_2 : ptr<function, vec2<f32>>,  hitPenetration_2 : ptr<function, f32>)
{
    var _S13 : bool;
    if(!(*hit_0))
    {
        _S13 = true;
    }
    else
    {
        _S13 = t_1 < (*hitT_2);
    }
    if(_S13)
    {
        _S13 = true;
    }
    else
    {
        if(t_1 == (*hitT_2))
        {
            _S13 = pen_0 > (*hitPenetration_2);
        }
        else
        {
            _S13 = false;
        }
    }
    if(_S13)
    {
        (*hit_0) = true;
        (*hitT_2) = t_1;
        (*hitNormal_2) = n_0;
        (*hitPenetration_2) = pen_0;
    }
    return;
}

fn RayVsDiagonalTriangle_0( rayOrig_2 : vec2<f32>,  rayDir_2 : vec2<f32>,  tileMin_0 : vec2<f32>,  rightAngleCorner_0 : vec2<f32>,  circleRadius_1 : f32,  hitT_3 : ptr<function, f32>,  hitNormal_3 : ptr<function, vec2<f32>>,  hitPenetration_3 : ptr<function, f32>) -> bool
{
    var openDir_0 : vec2<f32> = vec2<f32>(1.0f) - vec2<f32>(2.0f) * rightAngleCorner_0;
    var diagNormal_0 : vec2<f32> = openDir_0 * vec2<f32>(0.70710676908493042f);
    var xEdgeNormal_0 : vec2<f32> = vec2<f32>(0.0f, - openDir_0.y);
    var yEdgeNormal_0 : vec2<f32> = vec2<f32>(- openDir_0.x, 0.0f);
    var p00_0 : vec2<f32> = tileMin_0 + rightAngleCorner_0;
    var _S14 : f32 = rightAngleCorner_0.x;
    var _S15 : f32 = rightAngleCorner_0.y;
    var pX_0 : vec2<f32> = tileMin_0 + vec2<f32>(1.0f - _S14, _S15);
    var pY_0 : vec2<f32> = tileMin_0 + vec2<f32>(_S14, 1.0f - _S15);
    var hit_1 : bool = false;
    (*hitT_3) = 0.0f;
    (*hitNormal_3) = vec2<f32>(0.0f, 0.0f);
    (*hitPenetration_3) = 0.0f;
    var t_2 : f32;
    var n_1 : vec2<f32>;
    var pen_1 : f32;
    var _S16 : bool = RayVsOffsetSegment_0(rayOrig_2, rayDir_2, pY_0, pX_0, diagNormal_0, circleRadius_1, true, &(t_2), &(n_1), &(pen_1));
    if(_S16)
    {
        MergeHit_0(t_2, n_1, pen_1, &(hit_1), &((*hitT_3)), &((*hitNormal_3)), &((*hitPenetration_3)));
    }
    var _S17 : bool = RayVsOffsetSegment_0(rayOrig_2, rayDir_2, p00_0, pY_0, yEdgeNormal_0, circleRadius_1, false, &(t_2), &(n_1), &(pen_1));
    if(_S17)
    {
        MergeHit_0(t_2, n_1, pen_1, &(hit_1), &((*hitT_3)), &((*hitNormal_3)), &((*hitPenetration_3)));
    }
    var _S18 : bool = RayVsOffsetSegment_0(rayOrig_2, rayDir_2, p00_0, pX_0, xEdgeNormal_0, circleRadius_1, false, &(t_2), &(n_1), &(pen_1));
    if(_S18)
    {
        MergeHit_0(t_2, n_1, pen_1, &(hit_1), &((*hitT_3)), &((*hitNormal_3)), &((*hitPenetration_3)));
    }
    var _S19 : bool = RayVsDisk_0(rayOrig_2, rayDir_2, pY_0, circleRadius_1, &(t_2), &(n_1), &(pen_1));
    if(_S19)
    {
        MergeHit_0(t_2, n_1, pen_1, &(hit_1), &((*hitT_3)), &((*hitNormal_3)), &((*hitPenetration_3)));
    }
    var _S20 : bool = RayVsDisk_0(rayOrig_2, rayDir_2, pX_0, circleRadius_1, &(t_2), &(n_1), &(pen_1));
    if(_S20)
    {
        MergeHit_0(t_2, n_1, pen_1, &(hit_1), &((*hitT_3)), &((*hitNormal_3)), &((*hitPenetration_3)));
    }
    var _S21 : bool = RayVsDisk_0(rayOrig_2, rayDir_2, p00_0, circleRadius_1, &(t_2), &(n_1), &(pen_1));
    if(_S21)
    {
        MergeHit_0(t_2, n_1, pen_1, &(hit_1), &((*hitT_3)), &((*hitNormal_3)), &((*hitPenetration_3)));
    }
    return hit_1;
}

fn RayVsSquare_0( rayOrig_3 : vec2<f32>,  rayDir_3 : vec2<f32>,  squareOrig_0 : vec2<f32>,  squareRadius_0 : f32,  hitT_4 : ptr<function, f32>,  hitNormal_4 : ptr<function, vec2<f32>>,  hitPenetration_4 : ptr<function, f32>) -> bool
{
    (*hitT_4) = 0.0f;
    (*hitNormal_4) = vec2<f32>(0.0f, 0.0f);
    (*hitPenetration_4) = 0.0f;
    var rayOrigRel_0 : vec2<f32> = rayOrig_3 - squareOrig_0;
    var _S22 : vec2<f32> = vec2<f32>(- squareRadius_0);
    var _S23 : vec2<f32> = vec2<f32>(squareRadius_0);
    var _S24 : f32;
    if(all((clamp(rayOrigRel_0, _S22, _S23)) == rayOrigRel_0))
    {
        (*hitT_4) = 0.0f;
        var depth_0 : vec2<f32> = _S23 - abs(rayOrigRel_0);
        var _S25 : f32 = depth_0.x;
        var _S26 : f32 = depth_0.y;
        if(_S25 < _S26)
        {
            if((rayOrigRel_0.x) < 0.0f)
            {
                _S24 = -1.0f;
            }
            else
            {
                _S24 = 1.0f;
            }
            (*hitNormal_4) = vec2<f32>(_S24, 0.0f);
            (*hitPenetration_4) = _S25;
        }
        else
        {
            if((rayOrigRel_0.y) < 0.0f)
            {
                _S24 = -1.0f;
            }
            else
            {
                _S24 = 1.0f;
            }
            (*hitNormal_4) = vec2<f32>(0.0f, _S24);
            (*hitPenetration_4) = _S26;
        }
        return true;
    }
    var t1_0 : vec2<f32> = (_S22 - rayOrigRel_0) / rayDir_3;
    var t2_0 : vec2<f32> = (_S23 - rayOrigRel_0) / rayDir_3;
    var tEnter_0 : vec2<f32> = min(t1_0, t2_0);
    var tExit_0 : vec2<f32> = max(t1_0, t2_0);
    var _S27 : f32 = tEnter_0.x;
    var _S28 : f32 = tEnter_0.y;
    var tNear_0 : f32 = max(_S27, _S28);
    var tFar_0 : f32 = min(tExit_0.x, tExit_0.y);
    var _S29 : bool;
    if(tNear_0 > tFar_0)
    {
        _S29 = true;
    }
    else
    {
        _S29 = tFar_0 < 0.0f;
    }
    if(_S29)
    {
        return false;
    }
    (*hitT_4) = max(tNear_0, 0.0f);
    if(_S27 > _S28)
    {
        if((rayDir_3.x) < 0.0f)
        {
            _S24 = 1.0f;
        }
        else
        {
            _S24 = -1.0f;
        }
        (*hitNormal_4) = vec2<f32>(_S24, 0.0f);
    }
    else
    {
        if((rayDir_3.y) < 0.0f)
        {
            _S24 = 1.0f;
        }
        else
        {
            _S24 = -1.0f;
        }
        (*hitNormal_4) = vec2<f32>(0.0f, _S24);
    }
    (*hitPenetration_4) = 0.0f;
    return true;
}

fn OnPlayerHit_0( gs_3 : ptr<function, Struct_GameState_0>)
{
    if(((*gs_3).InvulnTimer_0) > 0.0f)
    {
        return;
    }
    if(((*gs_3).HP_0) > u32(0))
    {
        (*gs_3).HP_0 = (*gs_3).HP_0 - u32(1);
    }
    (*gs_3).InvulnTimer_0 = _Simulate_0CB.PlayerInvulnTimer_0;
    return;
}

fn AttemptMovePlayer_0( gs_4 : ptr<function, Struct_GameState_0>,  moveVec_0 : vec2<f32>)
{
    var moveAABB_0 : vec4<i32> = combineAABB_0(TileAABB_0((*gs_4).PosXY_0, _Simulate_0CB.PlayerRadiusCollision_0), TileAABB_0((*gs_4).PosXY_0 + moveVec_0, _Simulate_0CB.PlayerRadiusCollision_0));
    var moveVegMag_0 : f32 = length(moveVec_0);
    var moveVecHat_0 : vec2<f32>;
    if(moveVegMag_0 > 0.0f)
    {
        moveVecHat_0 = moveVec_0 / vec2<f32>(moveVegMag_0);
    }
    else
    {
        moveVecHat_0 = vec2<f32>(0.0f, 0.0f);
    }
    var tileCoord_1 : vec2<u32> = (*gs_4).TileXY_0;
    tileCoord_1[i32(1)] = u32(16) - (*gs_4).TileXY_0.y - u32(1);
    var _S30 : vec2<u32> = tileCoord_1 * vec2<u32>(u32(16), u32(11));
    const _S31 : vec2<f32> = vec2<f32>(0.0f, 0.0f);
    var _S32 : i32 = moveAABB_0.y;
    var closestHitT_0 : f32 = moveVegMag_0;
    var closestHitPenetration_0 : f32 = 0.0f;
    var closestHitNormal_0 : vec2<f32> = _S31;
    var hitObject_0 : bool = false;
    var iy_1 : i32 = _S32;
    for(;;)
    {
        if(iy_1 <= (moveAABB_0.w))
        {
        }
        else
        {
            break;
        }
        var _S33 : i32 = moveAABB_0.x;
        var closestHitT_1 : f32 = closestHitT_0;
        var closestHitPenetration_1 : f32 = closestHitPenetration_0;
        var closestHitNormal_1 : vec2<f32> = closestHitNormal_0;
        var hitObject_1 : bool = hitObject_0;
        var ix_1 : i32 = _S33;
        for(;;)
        {
            if(ix_1 <= (moveAABB_0.z))
            {
            }
            else
            {
                break;
            }
            var _S34 : vec3<i32> = vec3<i32>(vec3<u32>(_S30 + vec2<u32>(u32(ix_1), u32(iy_1)), u32(0)));
            var tileInfo_2 : MapTileInfo_0;
            GetMapTileInfo_0(u32(((textureLoad((_loadedTexture_6), ((_S34)).xy, ((_S34)).z)) * vec4<f32>(255.0f)).x), (*gs_4).HasLaser_0, &(tileInfo_2));
            var closestHitNormal_2 : vec2<f32>;
            var closestHitT_2 : f32;
            var closestHitPenetration_2 : f32;
            var _S35 : bool;
            var hitObject_2 : bool;
            switch(tileInfo_2.intersectionType_0)
            {
            case u32(0), :
                {
                    closestHitT_2 = closestHitT_1;
                    closestHitPenetration_2 = closestHitPenetration_1;
                    closestHitNormal_2 = closestHitNormal_1;
                    hitObject_2 = hitObject_1;
                    break;
                }
            case u32(6), :
                {
                    var circleCenter_0 : vec2<f32> = vec2<f32>(f32(ix_1), f32(iy_1)) + vec2<f32>(0.5f);
                    var circleRadius_2 : f32 = _Simulate_0CB.PlayerRadiusCollision_0 + 0.44999998807907104f;
                    var hitT_5 : f32 = 0.0f;
                    var hitNormal_5 : vec2<f32> = _S31;
                    var hitPenetration_5 : f32 = 0.0f;
                    var didHit_0 : bool = RayVsDisk_0((*gs_4).PosXY_0, moveVecHat_0, circleCenter_0, circleRadius_2, &(hitT_5), &(hitNormal_5), &(hitPenetration_5));
                    if(didHit_0)
                    {
                        if(hitT_5 < closestHitT_1)
                        {
                            _S35 = true;
                        }
                        else
                        {
                            if(hitT_5 == closestHitT_1)
                            {
                                _S35 = hitPenetration_5 > closestHitPenetration_1;
                            }
                            else
                            {
                                _S35 = false;
                            }
                        }
                    }
                    else
                    {
                        _S35 = false;
                    }
                    if(_S35)
                    {
                        closestHitT_2 = hitT_5;
                        closestHitPenetration_2 = hitPenetration_5;
                        closestHitNormal_2 = hitNormal_5;
                        hitObject_2 = true;
                    }
                    else
                    {
                        closestHitT_2 = closestHitT_1;
                        closestHitPenetration_2 = closestHitPenetration_1;
                        closestHitNormal_2 = closestHitNormal_1;
                        hitObject_2 = hitObject_1;
                    }
                    break;
                }
            case u32(1), u32(2), u32(3), u32(4), :
                {
                    if((tileInfo_2.intersectionType_0) == u32(2))
                    {
                        closestHitNormal_2 = vec2<f32>(1.0f, 0.0f);
                    }
                    else
                    {
                        closestHitNormal_2 = _S31;
                    }
                    var rightAngleCorner_1 : vec2<f32>;
                    if((tileInfo_2.intersectionType_0) == u32(3))
                    {
                        rightAngleCorner_1 = vec2<f32>(1.0f, 1.0f);
                    }
                    else
                    {
                        rightAngleCorner_1 = closestHitNormal_2;
                    }
                    var rightAngleCorner_2 : vec2<f32>;
                    if((tileInfo_2.intersectionType_0) == u32(4))
                    {
                        rightAngleCorner_2 = vec2<f32>(0.0f, 1.0f);
                    }
                    else
                    {
                        rightAngleCorner_2 = rightAngleCorner_1;
                    }
                    var hitT_6 : f32 = 0.0f;
                    var hitNormal_6 : vec2<f32> = _S31;
                    var hitPenetration_6 : f32 = 0.0f;
                    var didHit_1 : bool = RayVsDiagonalTriangle_0((*gs_4).PosXY_0, moveVecHat_0, vec2<f32>(f32(ix_1), f32(iy_1)), rightAngleCorner_2, _Simulate_0CB.PlayerRadiusCollision_0, &(hitT_6), &(hitNormal_6), &(hitPenetration_6));
                    if(didHit_1)
                    {
                        if(hitT_6 < closestHitT_1)
                        {
                            _S35 = true;
                        }
                        else
                        {
                            if(hitT_6 == closestHitT_1)
                            {
                                _S35 = hitPenetration_6 > closestHitPenetration_1;
                            }
                            else
                            {
                                _S35 = false;
                            }
                        }
                    }
                    else
                    {
                        _S35 = false;
                    }
                    var closestHitNormal_3 : vec2<f32>;
                    if(_S35)
                    {
                        closestHitT_2 = hitT_6;
                        closestHitPenetration_2 = hitPenetration_6;
                        closestHitNormal_3 = hitNormal_6;
                        hitObject_2 = true;
                    }
                    else
                    {
                        closestHitT_2 = closestHitT_1;
                        closestHitPenetration_2 = closestHitPenetration_1;
                        closestHitNormal_3 = closestHitNormal_1;
                        hitObject_2 = hitObject_1;
                    }
                    closestHitNormal_2 = closestHitNormal_3;
                    break;
                }
            case u32(5), :
                {
                    var squareCenter_0 : vec2<f32> = vec2<f32>(f32(ix_1), f32(iy_1)) + vec2<f32>(0.5f);
                    var squareRadius_1 : f32 = _Simulate_0CB.PlayerRadiusCollision_0 + 0.5f;
                    var hitT_7 : f32 = 0.0f;
                    var hitNormal_7 : vec2<f32> = _S31;
                    var hitPenetration_7 : f32 = 0.0f;
                    var didHit_2 : bool = RayVsSquare_0((*gs_4).PosXY_0, moveVecHat_0, squareCenter_0, squareRadius_1, &(hitT_7), &(hitNormal_7), &(hitPenetration_7));
                    if(didHit_2)
                    {
                        if(hitT_7 < closestHitT_1)
                        {
                            _S35 = true;
                        }
                        else
                        {
                            if(hitT_7 == closestHitT_1)
                            {
                                _S35 = hitPenetration_7 > closestHitPenetration_1;
                            }
                            else
                            {
                                _S35 = false;
                            }
                        }
                    }
                    else
                    {
                        _S35 = false;
                    }
                    if(_S35)
                    {
                        closestHitT_2 = hitT_7;
                        closestHitPenetration_2 = hitPenetration_7;
                        closestHitNormal_2 = hitNormal_7;
                        hitObject_2 = true;
                    }
                    else
                    {
                        closestHitT_2 = closestHitT_1;
                        closestHitPenetration_2 = closestHitPenetration_1;
                        closestHitNormal_2 = closestHitNormal_1;
                        hitObject_2 = hitObject_1;
                    }
                    break;
                }
            case u32(7), :
                {
                    if((abs((vec2<f32>(f32(ix_1), f32(iy_1)) + vec2<f32>(0.5f) - (*gs_4).PosXY_0).y)) < 0.10000000149011612f)
                    {
                        const _S36 : vec2<u32> = vec2<u32>(u32(7), u32(0));
                        if(all(((*gs_4).TileXY_0) == _S36))
                        {
                            (*gs_4).TileXY_0 = vec2<u32>(u32(7), u32(8));
                            (*gs_4).PosXY_0 = vec2<f32>(7.5f, 10.0f);
                            OnNewRoomEntered_0(&((*gs_4)));
                        }
                        else
                        {
                            if(all(((*gs_4).TileXY_0) == vec2<u32>(u32(7), u32(8))))
                            {
                                (*gs_4).TileXY_0 = _S36;
                                (*gs_4).PosXY_0 = vec2<f32>(4.5f, 2.0f);
                                OnNewRoomEntered_0(&((*gs_4)));
                            }
                        }
                    }
                    closestHitT_2 = closestHitT_1;
                    closestHitPenetration_2 = closestHitPenetration_1;
                    closestHitNormal_2 = closestHitNormal_1;
                    hitObject_2 = hitObject_1;
                    break;
                }
            case u32(8), :
                {
                    var playerToTile_0 : vec2<f32> = vec2<f32>(f32(ix_1), f32(iy_1)) + vec2<f32>(0.5f) - (*gs_4).PosXY_0;
                    if((dot(playerToTile_0, playerToTile_0)) < 0.09000000357627869f)
                    {
                        (*gs_4).HasLaser_0 = u32(1);
                    }
                    closestHitT_2 = closestHitT_1;
                    closestHitPenetration_2 = closestHitPenetration_1;
                    closestHitNormal_2 = closestHitNormal_1;
                    hitObject_2 = hitObject_1;
                    break;
                }
            case u32(9), :
                {
                    var playerToTile_1 : vec2<f32> = vec2<f32>(f32(ix_1), f32(iy_1)) + vec2<f32>(0.5f) - (*gs_4).PosXY_0;
                    if((dot(playerToTile_1, playerToTile_1)) < 0.09000000357627869f)
                    {
                        (*gs_4).ShowingDialog_0 = u32(2);
                    }
                    closestHitT_2 = closestHitT_1;
                    closestHitPenetration_2 = closestHitPenetration_1;
                    closestHitNormal_2 = closestHitNormal_1;
                    hitObject_2 = hitObject_1;
                    break;
                }
            case default, :
                {
                    closestHitT_2 = closestHitT_1;
                    closestHitPenetration_2 = closestHitPenetration_1;
                    closestHitNormal_2 = closestHitNormal_1;
                    hitObject_2 = hitObject_1;
                    break;
                }
            }
            var ix_2 : i32 = ix_1 + i32(1);
            closestHitT_1 = closestHitT_2;
            closestHitPenetration_1 = closestHitPenetration_2;
            closestHitNormal_1 = closestHitNormal_2;
            hitObject_1 = hitObject_2;
            ix_1 = ix_2;
        }
        var iy_2 : i32 = iy_1 + i32(1);
        closestHitT_0 = closestHitT_1;
        closestHitPenetration_0 = closestHitPenetration_1;
        closestHitNormal_0 = closestHitNormal_1;
        hitObject_0 = hitObject_1;
        iy_1 = iy_2;
    }
    (*gs_4).PosXY_0 = (*gs_4).PosXY_0 + closestHitNormal_0 * vec2<f32>(closestHitPenetration_0);
    var _S37 : vec2<f32> = moveVecHat_0 * vec2<f32>(max(0.0f, closestHitT_0 - 0.00999999977648258f));
    if(hitObject_0)
    {
        (*gs_4).Velocity_0 = reflect((*gs_4).Velocity_0, closestHitNormal_0) * vec2<f32>(_Simulate_0CB.PlayerBounce_0);
    }
    var enemyIndex_0 : u32 = u32(0);
    for(;;)
    {
        if(enemyIndex_0 < (_Simulate_0CB.MaxEnemies_0))
        {
        }
        else
        {
            break;
        }
        if((Enemies[enemyIndex_0].Type_0) == u32(0))
        {
            enemyIndex_0 = enemyIndex_0 + u32(1);
            continue;
        }
        var hitT_8 : f32;
        var hitNormal_8 : vec2<f32>;
        var hitPenetration_8 : f32;
        if(RayVsDisk_0((*gs_4).PosXY_0, _S37, Enemies[enemyIndex_0].Pos_1, _Simulate_0CB.EnemyRadiusCollision_0 + _Simulate_0CB.PlayerRadiusCollision_0, &(hitT_8), &(hitNormal_8), &(hitPenetration_8)))
        {
            OnPlayerHit_0(&((*gs_4)));
        }
        enemyIndex_0 = enemyIndex_0 + u32(1);
    }
    var _S38 : vec2<f32> = (*gs_4).PosXY_0 + _S37;
    (*gs_4).PosXY_0 = _S38;
    if((_S38.x) < 0.25f)
    {
        if(((*gs_4).TileXY_0.x) > u32(0))
        {
            (*gs_4).TileXY_0[i32(0)] = (*gs_4).TileXY_0[i32(0)] - u32(1);
            (*gs_4).PosXY_0[i32(0)] = vec2<f32>(vec2<u32>(u32(16), u32(11))).x - 0.30000001192092896f;
            OnNewRoomEntered_0(&((*gs_4)));
        }
        else
        {
            (*gs_4).PosXY_0[i32(0)] = 0.25f;
            (*gs_4).Velocity_0[i32(0)] = (*gs_4).Velocity_0[i32(0)] * - _Simulate_0CB.PlayerBounce_0;
        }
    }
    else
    {
        var _S39 : f32 = vec2<f32>(vec2<u32>(u32(16), u32(11))).x - 0.25f;
        if(((*gs_4).PosXY_0.x) > _S39)
        {
            if(((*gs_4).TileXY_0.x) < u32(15))
            {
                (*gs_4).TileXY_0[i32(0)] = (*gs_4).TileXY_0[i32(0)] + u32(1);
                (*gs_4).PosXY_0[i32(0)] = 0.30000001192092896f;
                OnNewRoomEntered_0(&((*gs_4)));
            }
            else
            {
                (*gs_4).PosXY_0[i32(0)] = _S39;
                (*gs_4).Velocity_0[i32(0)] = (*gs_4).Velocity_0[i32(0)] * - _Simulate_0CB.PlayerBounce_0;
            }
        }
    }
    if(((*gs_4).PosXY_0.y) < 0.25f)
    {
        if(((*gs_4).TileXY_0.y) < u32(15))
        {
            (*gs_4).TileXY_0[i32(1)] = (*gs_4).TileXY_0[i32(1)] + u32(1);
            (*gs_4).PosXY_0[i32(1)] = vec2<f32>(vec2<u32>(u32(16), u32(11))).y - 0.30000001192092896f;
            OnNewRoomEntered_0(&((*gs_4)));
        }
        else
        {
            (*gs_4).PosXY_0[i32(1)] = 0.25f;
            (*gs_4).Velocity_0[i32(1)] = (*gs_4).Velocity_0[i32(1)] * - _Simulate_0CB.PlayerBounce_0;
        }
    }
    else
    {
        var _S40 : f32 = vec2<f32>(vec2<u32>(u32(16), u32(11))).y - 0.25f;
        if(((*gs_4).PosXY_0.y) > _S40)
        {
            if(((*gs_4).TileXY_0.y) > u32(0))
            {
                (*gs_4).TileXY_0[i32(1)] = (*gs_4).TileXY_0[i32(1)] - u32(1);
                (*gs_4).PosXY_0[i32(1)] = 0.30000001192092896f;
                OnNewRoomEntered_0(&((*gs_4)));
            }
            else
            {
                (*gs_4).PosXY_0[i32(1)] = _S40;
                (*gs_4).Velocity_0[i32(1)] = (*gs_4).Velocity_0[i32(1)] * - _Simulate_0CB.PlayerBounce_0;
            }
        }
    }
    (*gs_4).PosXY_0 = clamp((*gs_4).PosXY_0, _S31, vec2<f32>(vec2<u32>(u32(16), u32(11))));
    return;
}

fn SpawnBullet_0( state_1 : u32,  position_0 : vec2<f32>,  velocity_0 : vec2<f32>,  lifetime_0 : f32)
{
    var i_2 : u32 = u32(0);
    for(;;)
    {
        if(i_2 < (_Simulate_0CB.MaxBullets_0))
        {
        }
        else
        {
            break;
        }
        if((Bullets[i_2].State_0) == u32(0))
        {
            Bullets[i_2].State_0 = state_1;
            Bullets[i_2].Pos_0 = position_0;
            Bullets[i_2].Velocity_1 = velocity_0;
            Bullets[i_2].Lifetime_0 = lifetime_0;
            return;
        }
        i_2 = i_2 + u32(1);
    }
    return;
}

fn AttemptMoveBullet_0( index_0 : i32,  gs_5 : ptr<function, Struct_GameState_0>)
{
    var moveVec_1 : vec2<f32> = Bullets[index_0].Velocity_1 * vec2<f32>(_Simulate_0CB.iTimeDelta_0);
    var moveAABB_1 : vec4<i32> = combineAABB_0(TileAABB_0(Bullets[index_0].Pos_0, _Simulate_0CB.BulletRadiusCollision_0), TileAABB_0(Bullets[index_0].Pos_0 + moveVec_1, _Simulate_0CB.BulletRadiusCollision_0));
    var moveVegMag_1 : f32 = length(moveVec_1);
    var moveVecHat_1 : vec2<f32>;
    if(moveVegMag_1 > 0.0f)
    {
        moveVecHat_1 = moveVec_1 / vec2<f32>(moveVegMag_1);
    }
    else
    {
        moveVecHat_1 = vec2<f32>(0.0f, 0.0f);
    }
    var tileCoord_2 : vec2<u32> = (*gs_5).TileXY_0;
    tileCoord_2[i32(1)] = u32(16) - (*gs_5).TileXY_0.y - u32(1);
    var _S41 : vec2<u32> = tileCoord_2 * vec2<u32>(u32(16), u32(11));
    const _S42 : vec2<f32> = vec2<f32>(0.0f, 0.0f);
    var _S43 : i32 = moveAABB_1.y;
    var closestHitT_3 : f32 = moveVegMag_1;
    var closestHitPenetration_3 : f32 = 0.0f;
    var closestHitNormal_4 : vec2<f32> = _S42;
    var hitObject_3 : bool = false;
    var iy_3 : i32 = _S43;
    for(;;)
    {
        if(iy_3 <= (moveAABB_1.w))
        {
        }
        else
        {
            break;
        }
        var _S44 : i32 = moveAABB_1.x;
        var closestHitT_4 : f32 = closestHitT_3;
        var closestHitPenetration_4 : f32 = closestHitPenetration_3;
        var closestHitNormal_5 : vec2<f32> = closestHitNormal_4;
        var hitObject_4 : bool = hitObject_3;
        var ix_3 : i32 = _S44;
        for(;;)
        {
            if(ix_3 <= (moveAABB_1.z))
            {
            }
            else
            {
                break;
            }
            var _S45 : vec3<i32> = vec3<i32>(vec3<u32>(_S41 + vec2<u32>(u32(ix_3), u32(iy_3)), u32(0)));
            var tileInfo_3 : MapTileInfo_0;
            GetMapTileInfo_0(u32(((textureLoad((_loadedTexture_6), ((_S45)).xy, ((_S45)).z)) * vec4<f32>(255.0f)).x), (*gs_5).HasLaser_0, &(tileInfo_3));
            var closestHitNormal_6 : vec2<f32>;
            var closestHitT_5 : f32;
            var closestHitPenetration_5 : f32;
            var _S46 : bool;
            var hitObject_5 : bool;
            switch(tileInfo_3.intersectionType_0)
            {
            case u32(0), :
                {
                    closestHitT_5 = closestHitT_4;
                    closestHitPenetration_5 = closestHitPenetration_4;
                    closestHitNormal_6 = closestHitNormal_5;
                    hitObject_5 = hitObject_4;
                    break;
                }
            case u32(6), :
                {
                    var circleCenter_1 : vec2<f32> = vec2<f32>(f32(ix_3), f32(iy_3)) + vec2<f32>(0.5f);
                    var circleRadius_3 : f32 = _Simulate_0CB.BulletRadiusCollision_0 + 0.44999998807907104f;
                    var hitT_9 : f32 = 0.0f;
                    var hitNormal_9 : vec2<f32> = _S42;
                    var hitPenetration_9 : f32 = 0.0f;
                    var didHit_3 : bool = RayVsDisk_0(Bullets[index_0].Pos_0, moveVecHat_1, circleCenter_1, circleRadius_3, &(hitT_9), &(hitNormal_9), &(hitPenetration_9));
                    if(didHit_3)
                    {
                        if(hitT_9 < closestHitT_4)
                        {
                            _S46 = true;
                        }
                        else
                        {
                            if(hitT_9 == closestHitT_4)
                            {
                                _S46 = hitPenetration_9 > closestHitPenetration_4;
                            }
                            else
                            {
                                _S46 = false;
                            }
                        }
                    }
                    else
                    {
                        _S46 = false;
                    }
                    if(_S46)
                    {
                        closestHitT_5 = hitT_9;
                        closestHitPenetration_5 = hitPenetration_9;
                        closestHitNormal_6 = hitNormal_9;
                        hitObject_5 = true;
                    }
                    else
                    {
                        closestHitT_5 = closestHitT_4;
                        closestHitPenetration_5 = closestHitPenetration_4;
                        closestHitNormal_6 = closestHitNormal_5;
                        hitObject_5 = hitObject_4;
                    }
                    break;
                }
            case u32(1), u32(2), u32(3), u32(4), :
                {
                    if((tileInfo_3.intersectionType_0) == u32(2))
                    {
                        closestHitNormal_6 = vec2<f32>(1.0f, 0.0f);
                    }
                    else
                    {
                        closestHitNormal_6 = _S42;
                    }
                    var rightAngleCorner_3 : vec2<f32>;
                    if((tileInfo_3.intersectionType_0) == u32(3))
                    {
                        rightAngleCorner_3 = vec2<f32>(1.0f, 1.0f);
                    }
                    else
                    {
                        rightAngleCorner_3 = closestHitNormal_6;
                    }
                    var rightAngleCorner_4 : vec2<f32>;
                    if((tileInfo_3.intersectionType_0) == u32(4))
                    {
                        rightAngleCorner_4 = vec2<f32>(0.0f, 1.0f);
                    }
                    else
                    {
                        rightAngleCorner_4 = rightAngleCorner_3;
                    }
                    var hitT_10 : f32 = 0.0f;
                    var hitNormal_10 : vec2<f32> = _S42;
                    var hitPenetration_10 : f32 = 0.0f;
                    var didHit_4 : bool = RayVsDiagonalTriangle_0(Bullets[index_0].Pos_0, moveVecHat_1, vec2<f32>(f32(ix_3), f32(iy_3)), rightAngleCorner_4, _Simulate_0CB.BulletRadiusCollision_0, &(hitT_10), &(hitNormal_10), &(hitPenetration_10));
                    if(didHit_4)
                    {
                        if(hitT_10 < closestHitT_4)
                        {
                            _S46 = true;
                        }
                        else
                        {
                            if(hitT_10 == closestHitT_4)
                            {
                                _S46 = hitPenetration_10 > closestHitPenetration_4;
                            }
                            else
                            {
                                _S46 = false;
                            }
                        }
                    }
                    else
                    {
                        _S46 = false;
                    }
                    var closestHitNormal_7 : vec2<f32>;
                    if(_S46)
                    {
                        closestHitT_5 = hitT_10;
                        closestHitPenetration_5 = hitPenetration_10;
                        closestHitNormal_7 = hitNormal_10;
                        hitObject_5 = true;
                    }
                    else
                    {
                        closestHitT_5 = closestHitT_4;
                        closestHitPenetration_5 = closestHitPenetration_4;
                        closestHitNormal_7 = closestHitNormal_5;
                        hitObject_5 = hitObject_4;
                    }
                    closestHitNormal_6 = closestHitNormal_7;
                    break;
                }
            case u32(5), :
                {
                    var squareCenter_1 : vec2<f32> = vec2<f32>(f32(ix_3), f32(iy_3)) + vec2<f32>(0.5f);
                    var squareRadius_2 : f32 = _Simulate_0CB.BulletRadiusCollision_0 + 0.5f;
                    var hitT_11 : f32 = 0.0f;
                    var hitNormal_11 : vec2<f32> = _S42;
                    var hitPenetration_11 : f32 = 0.0f;
                    var didHit_5 : bool = RayVsSquare_0(Bullets[index_0].Pos_0, moveVecHat_1, squareCenter_1, squareRadius_2, &(hitT_11), &(hitNormal_11), &(hitPenetration_11));
                    if(didHit_5)
                    {
                        if(hitT_11 < closestHitT_4)
                        {
                            _S46 = true;
                        }
                        else
                        {
                            if(hitT_11 == closestHitT_4)
                            {
                                _S46 = hitPenetration_11 > closestHitPenetration_4;
                            }
                            else
                            {
                                _S46 = false;
                            }
                        }
                    }
                    else
                    {
                        _S46 = false;
                    }
                    if(_S46)
                    {
                        closestHitT_5 = hitT_11;
                        closestHitPenetration_5 = hitPenetration_11;
                        closestHitNormal_6 = hitNormal_11;
                        hitObject_5 = true;
                    }
                    else
                    {
                        closestHitT_5 = closestHitT_4;
                        closestHitPenetration_5 = closestHitPenetration_4;
                        closestHitNormal_6 = closestHitNormal_5;
                        hitObject_5 = hitObject_4;
                    }
                    break;
                }
            case default, :
                {
                    closestHitT_5 = closestHitT_4;
                    closestHitPenetration_5 = closestHitPenetration_4;
                    closestHitNormal_6 = closestHitNormal_5;
                    hitObject_5 = hitObject_4;
                    break;
                }
            }
            var ix_4 : i32 = ix_3 + i32(1);
            closestHitT_4 = closestHitT_5;
            closestHitPenetration_4 = closestHitPenetration_5;
            closestHitNormal_5 = closestHitNormal_6;
            hitObject_4 = hitObject_5;
            ix_3 = ix_4;
        }
        var iy_4 : i32 = iy_3 + i32(1);
        closestHitT_3 = closestHitT_4;
        closestHitPenetration_3 = closestHitPenetration_4;
        closestHitNormal_4 = closestHitNormal_5;
        hitObject_3 = hitObject_4;
        iy_3 = iy_4;
    }
    Bullets[index_0].Pos_0 = Bullets[index_0].Pos_0 + closestHitNormal_4 * vec2<f32>(closestHitPenetration_3);
    var moveVec_2 : vec2<f32> = moveVecHat_1 * vec2<f32>(max(0.0f, closestHitT_3 - 0.00999999977648258f));
    if(hitObject_3)
    {
        Bullets[index_0].Velocity_1 = reflect(Bullets[index_0].Velocity_1, closestHitNormal_4) * vec2<f32>(_Simulate_0CB.BulletBounce_0);
    }
    if((Bullets[index_0].State_0) == u32(1))
    {
        var enemyIndex_1 : u32 = u32(0);
        for(;;)
        {
            if(enemyIndex_1 < (_Simulate_0CB.MaxEnemies_0))
            {
            }
            else
            {
                break;
            }
            if((Enemies[enemyIndex_1].Type_0) == u32(0))
            {
                enemyIndex_1 = enemyIndex_1 + u32(1);
                continue;
            }
            var hitT_12 : f32;
            var hitNormal_12 : vec2<f32>;
            var hitPenetration_12 : f32;
            if(RayVsDisk_0(Bullets[index_0].Pos_0, moveVec_2, Enemies[enemyIndex_1].Pos_1, _Simulate_0CB.EnemyRadiusCollision_0 + _Simulate_0CB.BulletRadiusCollision_0, &(hitT_12), &(hitNormal_12), &(hitPenetration_12)))
            {
                Bullets[index_0].State_0 = u32(0);
                if((Enemies[enemyIndex_1].HP_1) > u32(0))
                {
                    Enemies[enemyIndex_1].HP_1 = Enemies[enemyIndex_1].HP_1 - u32(1);
                }
                break;
            }
            enemyIndex_1 = enemyIndex_1 + u32(1);
        }
    }
    else
    {
        var hitT_13 : f32;
        var hitNormal_13 : vec2<f32>;
        var hitPenetration_13 : f32;
        if(RayVsDisk_0(Bullets[index_0].Pos_0, moveVec_2, (*gs_5).PosXY_0, _Simulate_0CB.PlayerRadiusCollision_0 + _Simulate_0CB.BulletRadiusCollision_0, &(hitT_13), &(hitNormal_13), &(hitPenetration_13)))
        {
            Bullets[index_0].State_0 = u32(0);
            OnPlayerHit_0(&((*gs_5)));
        }
    }
    Bullets[index_0].Pos_0 = Bullets[index_0].Pos_0 + moveVec_2;
    return;
}

fn RandomFloat01_0( state_2 : ptr<function, u32>) -> f32
{
    var _S47 : u32 = HashPCG_0(&((*state_2)));
    return f32(_S47) / 4.294967296e+09f;
}

struct Struct_Enemy_0
{
    @align(16) Type_0 : u32,
    @align(4) _padding0_1 : f32,
    @align(8) Pos_1 : vec2<f32>,
    @align(16) State_1 : u32,
    @align(4) StateTimer_0 : f32,
    @align(8) RNGSeed_1 : u32,
    @align(4) Rotation_1 : f32,
    @align(16) HP_1 : u32,
    @align(4) MaxHP_0 : u32,
    @align(8) _padding1_0 : f32,
    @align(4) _padding2_0 : f32,
    @align(16) Pad1_2 : vec3<f32>,
    @align(4) _padding3_0 : f32,
};

fn AttemptMoveEnemy_0( enemy_0 : ptr<function, Struct_Enemy_0>,  gs_6 : Struct_GameState_0,  moveVec_3 : vec2<f32>)
{
    var moveAABB_2 : vec4<i32> = combineAABB_0(TileAABB_0((*enemy_0).Pos_1, _Simulate_0CB.EnemyRadiusCollision_0), TileAABB_0((*enemy_0).Pos_1 + moveVec_3, _Simulate_0CB.EnemyRadiusCollision_0));
    var moveVegMag_2 : f32 = length(moveVec_3);
    var moveVecHat_2 : vec2<f32>;
    if(moveVegMag_2 > 0.0f)
    {
        moveVecHat_2 = moveVec_3 / vec2<f32>(moveVegMag_2);
    }
    else
    {
        moveVecHat_2 = vec2<f32>(0.0f, 0.0f);
    }
    var tileCoord_3 : vec2<u32> = gs_6.TileXY_0;
    tileCoord_3[i32(1)] = u32(16) - gs_6.TileXY_0.y - u32(1);
    var _S48 : vec2<u32> = tileCoord_3 * vec2<u32>(u32(16), u32(11));
    const _S49 : vec2<f32> = vec2<f32>(0.0f, 0.0f);
    var _S50 : i32 = moveAABB_2.y;
    var closestHitT_6 : f32 = moveVegMag_2;
    var closestHitPenetration_6 : f32 = 0.0f;
    var closestHitNormal_8 : vec2<f32> = _S49;
    var iy_5 : i32 = _S50;
    for(;;)
    {
        if(iy_5 <= (moveAABB_2.w))
        {
        }
        else
        {
            break;
        }
        var _S51 : i32 = moveAABB_2.x;
        var closestHitT_7 : f32 = closestHitT_6;
        var closestHitPenetration_7 : f32 = closestHitPenetration_6;
        var closestHitNormal_9 : vec2<f32> = closestHitNormal_8;
        var ix_5 : i32 = _S51;
        for(;;)
        {
            if(ix_5 <= (moveAABB_2.z))
            {
            }
            else
            {
                break;
            }
            var _S52 : vec3<i32> = vec3<i32>(vec3<u32>(_S48 + vec2<u32>(u32(ix_5), u32(iy_5)), u32(0)));
            var tileInfo_4 : MapTileInfo_0;
            GetMapTileInfo_0(u32(((textureLoad((_loadedTexture_6), ((_S52)).xy, ((_S52)).z)) * vec4<f32>(255.0f)).x), gs_6.HasLaser_0, &(tileInfo_4));
            var closestHitNormal_10 : vec2<f32>;
            var closestHitT_8 : f32;
            var closestHitPenetration_8 : f32;
            var _S53 : bool;
            switch(tileInfo_4.intersectionType_0)
            {
            case u32(0), :
                {
                    closestHitT_8 = closestHitT_7;
                    closestHitPenetration_8 = closestHitPenetration_7;
                    closestHitNormal_10 = closestHitNormal_9;
                    break;
                }
            case u32(6), :
                {
                    var circleCenter_2 : vec2<f32> = vec2<f32>(f32(ix_5), f32(iy_5)) + vec2<f32>(0.5f);
                    var circleRadius_4 : f32 = _Simulate_0CB.EnemyRadiusCollision_0 + 0.44999998807907104f;
                    var hitT_14 : f32 = 0.0f;
                    var hitNormal_14 : vec2<f32> = _S49;
                    var hitPenetration_14 : f32 = 0.0f;
                    var didHit_6 : bool = RayVsDisk_0((*enemy_0).Pos_1, moveVecHat_2, circleCenter_2, circleRadius_4, &(hitT_14), &(hitNormal_14), &(hitPenetration_14));
                    if(didHit_6)
                    {
                        if(hitT_14 < closestHitT_7)
                        {
                            _S53 = true;
                        }
                        else
                        {
                            if(hitT_14 == closestHitT_7)
                            {
                                _S53 = hitPenetration_14 > closestHitPenetration_7;
                            }
                            else
                            {
                                _S53 = false;
                            }
                        }
                    }
                    else
                    {
                        _S53 = false;
                    }
                    if(_S53)
                    {
                        closestHitT_8 = hitT_14;
                        closestHitPenetration_8 = hitPenetration_14;
                        closestHitNormal_10 = hitNormal_14;
                    }
                    else
                    {
                        closestHitT_8 = closestHitT_7;
                        closestHitPenetration_8 = closestHitPenetration_7;
                        closestHitNormal_10 = closestHitNormal_9;
                    }
                    break;
                }
            case u32(1), u32(2), u32(3), u32(4), :
                {
                    if((tileInfo_4.intersectionType_0) == u32(2))
                    {
                        closestHitNormal_10 = vec2<f32>(1.0f, 0.0f);
                    }
                    else
                    {
                        closestHitNormal_10 = _S49;
                    }
                    var rightAngleCorner_5 : vec2<f32>;
                    if((tileInfo_4.intersectionType_0) == u32(3))
                    {
                        rightAngleCorner_5 = vec2<f32>(1.0f, 1.0f);
                    }
                    else
                    {
                        rightAngleCorner_5 = closestHitNormal_10;
                    }
                    var rightAngleCorner_6 : vec2<f32>;
                    if((tileInfo_4.intersectionType_0) == u32(4))
                    {
                        rightAngleCorner_6 = vec2<f32>(0.0f, 1.0f);
                    }
                    else
                    {
                        rightAngleCorner_6 = rightAngleCorner_5;
                    }
                    var hitT_15 : f32 = 0.0f;
                    var hitNormal_15 : vec2<f32> = _S49;
                    var hitPenetration_15 : f32 = 0.0f;
                    var didHit_7 : bool = RayVsDiagonalTriangle_0((*enemy_0).Pos_1, moveVecHat_2, vec2<f32>(f32(ix_5), f32(iy_5)), rightAngleCorner_6, _Simulate_0CB.EnemyRadiusCollision_0, &(hitT_15), &(hitNormal_15), &(hitPenetration_15));
                    if(didHit_7)
                    {
                        if(hitT_15 < closestHitT_7)
                        {
                            _S53 = true;
                        }
                        else
                        {
                            if(hitT_15 == closestHitT_7)
                            {
                                _S53 = hitPenetration_15 > closestHitPenetration_7;
                            }
                            else
                            {
                                _S53 = false;
                            }
                        }
                    }
                    else
                    {
                        _S53 = false;
                    }
                    var closestHitNormal_11 : vec2<f32>;
                    if(_S53)
                    {
                        closestHitT_8 = hitT_15;
                        closestHitPenetration_8 = hitPenetration_15;
                        closestHitNormal_11 = hitNormal_15;
                    }
                    else
                    {
                        closestHitT_8 = closestHitT_7;
                        closestHitPenetration_8 = closestHitPenetration_7;
                        closestHitNormal_11 = closestHitNormal_9;
                    }
                    closestHitNormal_10 = closestHitNormal_11;
                    break;
                }
            case u32(5), :
                {
                    var squareCenter_2 : vec2<f32> = vec2<f32>(f32(ix_5), f32(iy_5)) + vec2<f32>(0.5f);
                    var squareRadius_3 : f32 = _Simulate_0CB.EnemyRadiusCollision_0 + 0.5f;
                    var hitT_16 : f32 = 0.0f;
                    var hitNormal_16 : vec2<f32> = _S49;
                    var hitPenetration_16 : f32 = 0.0f;
                    var didHit_8 : bool = RayVsSquare_0((*enemy_0).Pos_1, moveVecHat_2, squareCenter_2, squareRadius_3, &(hitT_16), &(hitNormal_16), &(hitPenetration_16));
                    if(didHit_8)
                    {
                        if(hitT_16 < closestHitT_7)
                        {
                            _S53 = true;
                        }
                        else
                        {
                            if(hitT_16 == closestHitT_7)
                            {
                                _S53 = hitPenetration_16 > closestHitPenetration_7;
                            }
                            else
                            {
                                _S53 = false;
                            }
                        }
                    }
                    else
                    {
                        _S53 = false;
                    }
                    if(_S53)
                    {
                        closestHitT_8 = hitT_16;
                        closestHitPenetration_8 = hitPenetration_16;
                        closestHitNormal_10 = hitNormal_16;
                    }
                    else
                    {
                        closestHitT_8 = closestHitT_7;
                        closestHitPenetration_8 = closestHitPenetration_7;
                        closestHitNormal_10 = closestHitNormal_9;
                    }
                    break;
                }
            case default, :
                {
                    closestHitT_8 = closestHitT_7;
                    closestHitPenetration_8 = closestHitPenetration_7;
                    closestHitNormal_10 = closestHitNormal_9;
                    break;
                }
            }
            var ix_6 : i32 = ix_5 + i32(1);
            closestHitT_7 = closestHitT_8;
            closestHitPenetration_7 = closestHitPenetration_8;
            closestHitNormal_9 = closestHitNormal_10;
            ix_5 = ix_6;
        }
        var iy_6 : i32 = iy_5 + i32(1);
        closestHitT_6 = closestHitT_7;
        closestHitPenetration_6 = closestHitPenetration_7;
        closestHitNormal_8 = closestHitNormal_9;
        iy_5 = iy_6;
    }
    (*enemy_0).Pos_1 = clamp((*enemy_0).Pos_1 + closestHitNormal_8 * vec2<f32>(closestHitPenetration_6) + moveVecHat_2 * vec2<f32>(max(0.0f, closestHitT_6 - 0.00999999977648258f)), _S49, vec2<f32>(vec2<u32>(u32(16), u32(11))));
    return;
}

fn SimulateEnemy_0( enemy_1 : ptr<function, Struct_Enemy_0>,  gs_7 : Struct_GameState_0)
{
    if(((*enemy_1).Type_0) == u32(0))
    {
        return;
    }
    if(((*enemy_1).HP_1) == u32(0))
    {
        (*enemy_1).Type_0 = u32(0);
        return;
    }
    var lastStateTimer_0 : f32 = (*enemy_1).StateTimer_0;
    (*enemy_1).StateTimer_0 = (*enemy_1).StateTimer_0 - _Simulate_0CB.iTimeDelta_0;
    switch((*enemy_1).Type_0)
    {
    case u32(1), :
        {
            if(((*enemy_1).State_1) == u32(0))
            {
                var _S54 : u32 = (*enemy_1).RNGSeed_1;
                var _S55 : f32 = RandomFloat01_0(&(_S54));
                (*enemy_1).RNGSeed_1 = _S54;
                (*enemy_1).Rotation_1 = _S55 * 2.0f * 3.14159274101257324f;
                (*enemy_1).StateTimer_0 = -1.0f;
                (*enemy_1).HP_1 = u32(3);
                (*enemy_1).MaxHP_0 = u32(3);
            }
            (*enemy_1).Rotation_1 = ((*enemy_1).Rotation_1 + _Simulate_0CB.UFORotationSpeed_0 * _Simulate_0CB.iTimeDelta_0) % 6.28318548202514648f;
            if(((*enemy_1).StateTimer_0) <= 0.0f)
            {
                var _S56 : u32 = (*enemy_1).RNGSeed_1;
                var _S57 : u32 = HashPCG_0(&(_S56));
                (*enemy_1).RNGSeed_1 = _S56;
                (*enemy_1).State_1 = _S57 % u32(5) + u32(1);
                var _S58 : u32 = (*enemy_1).RNGSeed_1;
                var _S59 : f32 = RandomFloat01_0(&(_S58));
                (*enemy_1).RNGSeed_1 = _S58;
                (*enemy_1).StateTimer_0 = _S59 + 1.0f;
            }
            const _S60 : vec2<f32> = vec2<f32>(0.0f, 0.0f);
            var moveDir_0 : vec2<f32>;
            switch((*enemy_1).State_1)
            {
            case u32(1), :
                {
                    moveDir_0 = _S60;
                    break;
                }
            case u32(2), :
                {
                    moveDir_0 = vec2<f32>(1.0f, 0.0f);
                    break;
                }
            case u32(3), :
                {
                    moveDir_0 = vec2<f32>(-1.0f, 0.0f);
                    break;
                }
            case u32(4), :
                {
                    moveDir_0 = vec2<f32>(0.0f, 1.0f);
                    break;
                }
            case u32(5), :
                {
                    moveDir_0 = vec2<f32>(0.0f, -1.0f);
                    break;
                }
            case default, :
                {
                    moveDir_0 = _S60;
                    break;
                }
            }
            if((floor(lastStateTimer_0 * _Simulate_0CB.UFOShootRate_0)) != (floor((*enemy_1).StateTimer_0 * _Simulate_0CB.UFOShootRate_0)))
            {
                var _S61 : u32 = (*enemy_1).RNGSeed_1;
                var _S62 : f32 = RandomFloat01_0(&(_S61));
                (*enemy_1).RNGSeed_1 = _S61;
                var angle_0 : f32 = _S62 * 2.0f * 3.14159274101257324f;
                SpawnBullet_0(u32(2), (*enemy_1).Pos_1, vec2<f32>(cos(angle_0), sin(angle_0)) * vec2<f32>(_Simulate_0CB.UFOShotSpeed_0), _Simulate_0CB.UFOShotLifetime_0);
            }
            AttemptMoveEnemy_0(&((*enemy_1)), gs_7, moveDir_0 * vec2<f32>(_Simulate_0CB.iTimeDelta_0) * vec2<f32>(_Simulate_0CB.UFOSpeed_0));
            break;
        }
    case default, :
        {
            break;
        }
    }
    return;
}

@compute
@workgroup_size(8, 8, 1)
fn mainSim(@builtin(global_invocation_id) DTid_0 : vec3<u32>)
{
    var _S63 : u32 = gameState[i32(0)].HasLaser_0;
    var _S64 : u32 = gameState[i32(0)].RNGSeed_0;
    var _S65 : vec2<f32> = gameState[i32(0)].PosXY_0;
    var _S66 : vec2<f32> = gameState[i32(0)].Velocity_0;
    var _S67 : f32 = gameState[i32(0)].Rotation_0;
    var _S68 : f32 = gameState[i32(0)].Time_0;
    var _S69 : f32 = gameState[i32(0)].ShotTimer_0;
    var _S70 : u32 = gameState[i32(0)].HP_0;
    var _S71 : f32 = gameState[i32(0)].InvulnTimer_0;
    var _S72 : u32 = gameState[i32(0)].ShowingDialog_0;
    var _S73 : vec2<f32> = gameState[i32(0)].Pad1_0;
    var gs_8 : Struct_GameState_0;
    gs_8.TileXY_0 = gameState[i32(0)].TileXY_0;
    gs_8.HasLaser_0 = _S63;
    gs_8.RNGSeed_0 = _S64;
    gs_8.PosXY_0 = _S65;
    gs_8.Velocity_0 = _S66;
    gs_8.Rotation_0 = _S67;
    gs_8.Time_0 = _S68;
    gs_8.ShotTimer_0 = _S69;
    gs_8.HP_0 = _S70;
    gs_8.InvulnTimer_0 = _S71;
    gs_8.ShowingDialog_0 = _S72;
    gs_8.Pad1_0 = _S73;
    var _S74 : bool;
    if((_Simulate_0CB.FrameIndex_0) == u32(0))
    {
        _S74 = true;
    }
    else
    {
        _S74 = (gs_8.HP_0) == u32(0);
    }
    if(_S74)
    {
        Initialize_0(&(gs_8));
    }
    if((gs_8.ShowingDialog_0) != u32(0))
    {
        if((_Simulate_0CB.MouseState_0.z) != 0.0f)
        {
            gs_8.ShowingDialog_0 = u32(0);
        }
    }
    else
    {
        var thrustVec_0 : vec2<f32> = vec2<f32>(0.0f, 0.0f);
        if(KeyPressed_0(u32(37)))
        {
            _S74 = true;
        }
        else
        {
            _S74 = KeyPressed_0(u32(65));
        }
        if(_S74)
        {
            thrustVec_0[i32(0)] = thrustVec_0[i32(0)] - 1.0f;
        }
        if(KeyPressed_0(u32(39)))
        {
            _S74 = true;
        }
        else
        {
            _S74 = KeyPressed_0(u32(68));
        }
        if(_S74)
        {
            thrustVec_0[i32(0)] = thrustVec_0[i32(0)] + 1.0f;
        }
        if(KeyPressed_0(u32(38)))
        {
            _S74 = true;
        }
        else
        {
            _S74 = KeyPressed_0(u32(87));
        }
        if(_S74)
        {
            thrustVec_0[i32(1)] = thrustVec_0[i32(1)] - 1.0f;
        }
        if(KeyPressed_0(u32(40)))
        {
            _S74 = true;
        }
        else
        {
            _S74 = KeyPressed_0(u32(83));
        }
        if(_S74)
        {
            thrustVec_0[i32(1)] = thrustVec_0[i32(1)] + 1.0f;
        }
        if(any(thrustVec_0 != vec2<f32>(0.0f)))
        {
            var _S75 : vec2<f32> = normalize(thrustVec_0);
            thrustVec_0 = _S75;
            gs_8.Velocity_0 = gs_8.Velocity_0 + _S75 * vec2<f32>(_Simulate_0CB.PlayerAccel_0) * vec2<f32>(_Simulate_0CB.iTimeDelta_0);
        }
    }
    var _S76 : vec2<f32> = gs_8.Velocity_0 * vec2<f32>(exp(- _Simulate_0CB.PlayerDecel_0 * _Simulate_0CB.iTimeDelta_0));
    gs_8.Velocity_0 = _S76;
    var playerSpeed_0 : f32 = length(_S76);
    if(playerSpeed_0 > (_Simulate_0CB.PlayerMaxSpeed_0))
    {
        gs_8.Velocity_0 = gs_8.Velocity_0 * vec2<f32>((_Simulate_0CB.PlayerMaxSpeed_0 / playerSpeed_0));
    }
    AttemptMovePlayer_0(&(gs_8), gs_8.Velocity_0 * vec2<f32>(_Simulate_0CB.iTimeDelta_0));
    const c_RoomTilesF_0 : vec2<f32> = vec2<f32>(vec2<u32>(u32(16), u32(11)));
    var playerToMouse_0 : vec2<f32> = _Simulate_0CB.MouseState_0.xy * c_RoomTilesF_0 / vec2<f32>(_Simulate_0CB.RenderSize_0) - gs_8.PosXY_0;
    gs_8.Rotation_0 = atan2(- playerToMouse_0.y, playerToMouse_0.x) + 1.57079637050628662f;
    gs_8.Time_0 = (gs_8.Time_0 + _Simulate_0CB.iTimeDelta_0) % 3600.0f;
    if((_Simulate_0CB.MouseState_0.z) != 0.0f)
    {
        _S74 = (gs_8.HasLaser_0) != u32(0);
    }
    else
    {
        _S74 = false;
    }
    if(_S74)
    {
        if((gs_8.ShotTimer_0) >= (_Simulate_0CB.PlayerShootDelay_0))
        {
            gs_8.ShotTimer_0 = 0.0f;
            SpawnBullet_0(u32(1), gs_8.PosXY_0, normalize(playerToMouse_0) * vec2<f32>(_Simulate_0CB.PlayerShotSpeed_0), _Simulate_0CB.PlayerShotLifetime_0);
        }
        else
        {
            gs_8.ShotTimer_0 = gs_8.ShotTimer_0 + _Simulate_0CB.iTimeDelta_0;
        }
    }
    else
    {
        gs_8.ShotTimer_0 = _Simulate_0CB.PlayerShootDelay_0;
    }
    var i_3 : u32 = u32(0);
    for(;;)
    {
        if(i_3 < (_Simulate_0CB.MaxBullets_0))
        {
        }
        else
        {
            break;
        }
        if((Bullets[i_3].State_0) == u32(0))
        {
            i_3 = i_3 + u32(1);
            continue;
        }
        Bullets[i_3].Lifetime_0 = Bullets[i_3].Lifetime_0 - _Simulate_0CB.iTimeDelta_0;
        if((Bullets[i_3].Lifetime_0) < 0.0f)
        {
            Bullets[i_3].State_0 = u32(0);
            i_3 = i_3 + u32(1);
            continue;
        }
        AttemptMoveBullet_0(i32(i_3), &(gs_8));
        if(any((Bullets[i_3].Pos_0) < vec2<f32>(0.0f)))
        {
            _S74 = true;
        }
        else
        {
            _S74 = any((Bullets[i_3].Pos_0) > c_RoomTilesF_0);
        }
        if(_S74)
        {
            Bullets[i_3].State_0 = u32(0);
            i_3 = i_3 + u32(1);
            continue;
        }
        i_3 = i_3 + u32(1);
    }
    i_3 = u32(0);
    for(;;)
    {
        if(i_3 < (_Simulate_0CB.MaxEnemies_0))
        {
        }
        else
        {
            break;
        }
        var _S77 : f32 = Enemies[i_3]._padding0_1;
        var _S78 : vec2<f32> = Enemies[i_3].Pos_1;
        var _S79 : u32 = Enemies[i_3].State_1;
        var _S80 : f32 = Enemies[i_3].StateTimer_0;
        var _S81 : u32 = Enemies[i_3].RNGSeed_1;
        var _S82 : f32 = Enemies[i_3].Rotation_1;
        var _S83 : u32 = Enemies[i_3].HP_1;
        var _S84 : u32 = Enemies[i_3].MaxHP_0;
        var _S85 : f32 = Enemies[i_3]._padding1_0;
        var _S86 : f32 = Enemies[i_3]._padding2_0;
        var _S87 : vec3<f32> = Enemies[i_3].Pad1_2;
        var _S88 : f32 = Enemies[i_3]._padding3_0;
        var _S89 : Struct_Enemy_0;
        _S89.Type_0 = Enemies[i_3].Type_0;
        _S89._padding0_1 = _S77;
        _S89.Pos_1 = _S78;
        _S89.State_1 = _S79;
        _S89.StateTimer_0 = _S80;
        _S89.RNGSeed_1 = _S81;
        _S89.Rotation_1 = _S82;
        _S89.HP_1 = _S83;
        _S89.MaxHP_0 = _S84;
        _S89._padding1_0 = _S85;
        _S89._padding2_0 = _S86;
        _S89.Pad1_2 = _S87;
        _S89._padding3_0 = _S88;
        SimulateEnemy_0(&(_S89), gs_8);
        var _S90 : Struct_Enemy_0 = _S89;
        Enemies[i_3].Type_0 = _S89.Type_0;
        Enemies[i_3]._padding0_1 = _S90._padding0_1;
        Enemies[i_3].Pos_1 = _S90.Pos_1;
        Enemies[i_3].State_1 = _S90.State_1;
        Enemies[i_3].StateTimer_0 = _S90.StateTimer_0;
        Enemies[i_3].RNGSeed_1 = _S90.RNGSeed_1;
        Enemies[i_3].Rotation_1 = _S90.Rotation_1;
        Enemies[i_3].HP_1 = _S90.HP_1;
        Enemies[i_3].MaxHP_0 = _S90.MaxHP_0;
        Enemies[i_3]._padding1_0 = _S90._padding1_0;
        Enemies[i_3]._padding2_0 = _S90._padding2_0;
        Enemies[i_3].Pad1_2 = _S90.Pad1_2;
        Enemies[i_3]._padding3_0 = _S90._padding3_0;
        i_3 = i_3 + u32(1);
    }
    gs_8.InvulnTimer_0 = max(gs_8.InvulnTimer_0 - _Simulate_0CB.iTimeDelta_0, 0.0f);
    if(i32(bool(_Simulate_0CB.UnstickUp_0)) != i32(0))
    {
        gs_8.PosXY_0[i32(1)] = gs_8.PosXY_0[i32(1)] - 0.25f;
    }
    if(i32(bool(_Simulate_0CB.UnstickDown_0)) != i32(0))
    {
        gs_8.PosXY_0[i32(1)] = gs_8.PosXY_0[i32(1)] + 0.25f;
    }
    if(i32(bool(_Simulate_0CB.UnstickLeft_0)) != i32(0))
    {
        gs_8.PosXY_0[i32(0)] = gs_8.PosXY_0[i32(0)] - 0.25f;
    }
    if(i32(bool(_Simulate_0CB.UnstickRight_0)) != i32(0))
    {
        gs_8.PosXY_0[i32(0)] = gs_8.PosXY_0[i32(0)] + 0.25f;
    }
    var _S91 : Struct_GameState_0 = gs_8;
    gameState[i32(0)].TileXY_0 = gs_8.TileXY_0;
    gameState[i32(0)].HasLaser_0 = _S91.HasLaser_0;
    gameState[i32(0)].RNGSeed_0 = _S91.RNGSeed_0;
    gameState[i32(0)].PosXY_0 = _S91.PosXY_0;
    gameState[i32(0)].Velocity_0 = _S91.Velocity_0;
    gameState[i32(0)].Rotation_0 = _S91.Rotation_0;
    gameState[i32(0)].Time_0 = _S91.Time_0;
    gameState[i32(0)].ShotTimer_0 = _S91.ShotTimer_0;
    gameState[i32(0)].HP_0 = _S91.HP_0;
    gameState[i32(0)].InvulnTimer_0 = _S91.InvulnTimer_0;
    gameState[i32(0)].ShowingDialog_0 = _S91.ShowingDialog_0;
    gameState[i32(0)].Pad1_0 = _S91.Pad1_0;
    return;
}

`;

// -------------------- Struct Vertex Buffer Attributes

// Vertex buffer attributes for struct GameState
static StructVertexBufferAttributes_GameState =
[
    // TileXY
    {
        format: "uint32x2",
        offset: 0,
        shaderLocation: 0,
    },
    // HasLaser
    {
        format: "uint32",
        offset: 8,
        shaderLocation: 1,
    },
    // RNGSeed
    {
        format: "uint32",
        offset: 12,
        shaderLocation: 2,
    },
    // PosXY
    {
        format: "float32x2",
        offset: 16,
        shaderLocation: 3,
    },
    // Velocity
    {
        format: "float32x2",
        offset: 24,
        shaderLocation: 4,
    },
    // Rotation
    {
        format: "float32",
        offset: 32,
        shaderLocation: 5,
    },
    // Time
    {
        format: "float32",
        offset: 36,
        shaderLocation: 6,
    },
    // ShotTimer
    {
        format: "float32",
        offset: 40,
        shaderLocation: 7,
    },
    // HP
    {
        format: "uint32",
        offset: 44,
        shaderLocation: 8,
    },
    // InvulnTimer
    {
        format: "float32",
        offset: 48,
        shaderLocation: 9,
    },
    // ShowingDialog
    {
        format: "uint32",
        offset: 52,
        shaderLocation: 10,
    },
    // Pad1
    {
        format: "float32x2",
        offset: 56,
        shaderLocation: 11,
    },
];

// Vertex buffer attributes for struct Bullet
static StructVertexBufferAttributes_Bullet =
[
    // Pos
    {
        format: "float32x2",
        offset: 0,
        shaderLocation: 0,
    },
    // Velocity
    {
        format: "float32x2",
        offset: 8,
        shaderLocation: 1,
    },
    // Lifetime
    {
        format: "float32",
        offset: 16,
        shaderLocation: 2,
    },
    // State
    {
        format: "uint32",
        offset: 20,
        shaderLocation: 3,
    },
    // Pad1
    {
        format: "float32x2",
        offset: 24,
        shaderLocation: 4,
    },
];

// Vertex buffer attributes for struct Enemy
static StructVertexBufferAttributes_Enemy =
[
    // Type
    {
        format: "uint32",
        offset: 0,
        shaderLocation: 0,
    },
    // Pos
    {
        format: "float32x2",
        offset: 8,
        shaderLocation: 1,
    },
    // State
    {
        format: "uint32",
        offset: 16,
        shaderLocation: 2,
    },
    // StateTimer
    {
        format: "float32",
        offset: 20,
        shaderLocation: 3,
    },
    // RNGSeed
    {
        format: "uint32",
        offset: 24,
        shaderLocation: 4,
    },
    // Rotation
    {
        format: "float32",
        offset: 28,
        shaderLocation: 5,
    },
    // HP
    {
        format: "uint32",
        offset: 32,
        shaderLocation: 6,
    },
    // MaxHP
    {
        format: "uint32",
        offset: 36,
        shaderLocation: 7,
    },
    // Pad1
    {
        format: "float32x3",
        offset: 48,
        shaderLocation: 8,
    },
];

// Vertex buffer attributes for struct Enemy_Unpadded
static StructVertexBufferAttributes_Enemy_Unpadded =
[
    // Type
    {
        format: "uint32",
        offset: 0,
        shaderLocation: 0,
    },
    // Pos
    {
        format: "float32x2",
        offset: 4,
        shaderLocation: 1,
    },
    // State
    {
        format: "uint32",
        offset: 12,
        shaderLocation: 2,
    },
    // StateTimer
    {
        format: "float32",
        offset: 16,
        shaderLocation: 3,
    },
    // RNGSeed
    {
        format: "uint32",
        offset: 20,
        shaderLocation: 4,
    },
    // Rotation
    {
        format: "float32",
        offset: 24,
        shaderLocation: 5,
    },
    // HP
    {
        format: "uint32",
        offset: 28,
        shaderLocation: 6,
    },
    // MaxHP
    {
        format: "uint32",
        offset: 32,
        shaderLocation: 7,
    },
    // Pad1
    {
        format: "float32x3",
        offset: 36,
        shaderLocation: 8,
    },
];

// -------------------- Private Members

// Buffer GameState
buffer_GameState = null;
buffer_GameState_count = 0;
buffer_GameState_stride = 0;
buffer_GameState_usageFlags = GPUBufferUsage.COPY_DST | GPUBufferUsage.STORAGE;

// Buffer Keys
buffer_Keys = null;
buffer_Keys_count = 0;
buffer_Keys_stride = 0;
buffer_Keys_usageFlags = GPUBufferUsage.COPY_DST | GPUBufferUsage.STORAGE;

// Buffer Bullets
buffer_Bullets = null;
buffer_Bullets_count = 0;
buffer_Bullets_stride = 0;
buffer_Bullets_usageFlags = GPUBufferUsage.COPY_DST | GPUBufferUsage.STORAGE;

// Buffer Enemies
buffer_Enemies = null;
buffer_Enemies_count = 0;
buffer_Enemies_stride = 0;
buffer_Enemies_usageFlags = GPUBufferUsage.COPY_DST | GPUBufferUsage.STORAGE;

// Texture Render_color_ReadOnly : This is a read only texture copy to help get around read-write storage texture format limitations.
texture_Render_color_ReadOnly = null;
texture_Render_color_ReadOnly_size = [0, 0, 0];
texture_Render_color_ReadOnly_format = "";
texture_Render_color_ReadOnly_usageFlags = GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC | GPUTextureUsage.STORAGE_BINDING;

// Texture _loadedTexture_0 : Loaded from: art\kenney_skyboxes-space\skyboxes\skybox-space-nebula.png
texture__loadedTexture_0 = null;
texture__loadedTexture_0_size = [0, 0, 0];
texture__loadedTexture_0_format = "";
texture__loadedTexture_0_usageFlags = GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC | GPUTextureUsage.TEXTURE_BINDING;

// Texture _loadedTexture_1 : Loaded from: art\kenney_platformer-art-requests\tiles\%i.png
texture__loadedTexture_1 = null;
texture__loadedTexture_1_size = [0, 0, 0];
texture__loadedTexture_1_format = "";
texture__loadedTexture_1_usageFlags = GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC | GPUTextureUsage.TEXTURE_BINDING;

// Texture _loadedTexture_2 : Loaded from: art\kenney_space-shooter-remastered\png\playership1_green.png
texture__loadedTexture_2 = null;
texture__loadedTexture_2_size = [0, 0, 0];
texture__loadedTexture_2_format = "";
texture__loadedTexture_2_usageFlags = GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC | GPUTextureUsage.TEXTURE_BINDING;

// Texture _loadedTexture_3 : Loaded from: art\intro.png
texture__loadedTexture_3 = null;
texture__loadedTexture_3_size = [0, 0, 0];
texture__loadedTexture_3_format = "";
texture__loadedTexture_3_usageFlags = GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC | GPUTextureUsage.TEXTURE_BINDING;

// Texture _loadedTexture_4 : Loaded from: art\outro.png
texture__loadedTexture_4 = null;
texture__loadedTexture_4_size = [0, 0, 0];
texture__loadedTexture_4_format = "";
texture__loadedTexture_4_usageFlags = GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC | GPUTextureUsage.TEXTURE_BINDING;

// Texture _loadedTexture_5 : Loaded from: art\kenney_space-shooter-remastered\png\ufored.png
texture__loadedTexture_5 = null;
texture__loadedTexture_5_size = [0, 0, 0];
texture__loadedTexture_5_format = "";
texture__loadedTexture_5_usageFlags = GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC | GPUTextureUsage.TEXTURE_BINDING;

// Texture _loadedTexture_6 : Loaded from: map.png
texture__loadedTexture_6 = null;
texture__loadedTexture_6_size = [0, 0, 0];
texture__loadedTexture_6_format = "";
texture__loadedTexture_6_usageFlags = GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC | GPUTextureUsage.TEXTURE_BINDING;

// Constant buffer _Render_0CB
constantBuffer__Render_0CB = null;
constantBuffer__Render_0CB_size = 112;
constantBuffer__Render_0CB_usageFlags = GPUBufferUsage.COPY_DST | GPUBufferUsage.UNIFORM;

// Constant buffer _Simulate_0CB
constantBuffer__Simulate_0CB = null;
constantBuffer__Simulate_0CB_size = 144;
constantBuffer__Simulate_0CB_usageFlags = GPUBufferUsage.COPY_DST | GPUBufferUsage.UNIFORM;

// Compute Shader Simulate
Hash_Compute_Simulate = 0;
ShaderModule_Compute_Simulate = null;
BindGroupLayout_Compute_Simulate = null;
PipelineLayout_Compute_Simulate = null;
Pipeline_Compute_Simulate = null;

// Compute Shader Render
Hash_Compute_Render = 0;
ShaderModule_Compute_Render = null;
BindGroupLayout_Compute_Render = null;
PipelineLayout_Compute_Render = null;
Pipeline_Compute_Render = null;

// -------------------- Exported Members

// Texture Color
texture_Color = null;
texture_Color_size = [0, 0, 0];
texture_Color_format = "";
texture_Color_usageFlags = GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC | GPUTextureUsage.STORAGE_BINDING;

// -------------------- Public Variables

variable_RenderSize = [ 1280, 880 ];  // 16x11 screen of 64x64 tiles
variableDefault_RenderSize = [ 1280, 880 ];  // 16x11 screen of 64x64 tiles
variableChanged_RenderSize = [ false, false ];
variable_MaxBullets = 32;  // For both players and enemies
variableDefault_MaxBullets = 32;  // For both players and enemies
variableChanged_MaxBullets = false;
variable_MaxEnemies = 32;  // Maximum number of enemies that can exist
variableDefault_MaxEnemies = 32;  // Maximum number of enemies that can exist
variableChanged_MaxEnemies = false;
variable_UnstickUp = false;
variableDefault_UnstickUp = false;
variableChanged_UnstickUp = false;
variable_UnstickDown = false;
variableDefault_UnstickDown = false;
variableChanged_UnstickDown = false;
variable_UnstickLeft = false;
variableDefault_UnstickLeft = false;
variableChanged_UnstickLeft = false;
variable_UnstickRight = false;
variableDefault_UnstickRight = false;
variableChanged_UnstickRight = false;
variable_iTimeDelta = 0.;
variableDefault_iTimeDelta = 0.;
variableChanged_iTimeDelta = false;
variable_MouseState = [ 0., 0., 0., 0. ];
variableDefault_MouseState = [ 0., 0., 0., 0. ];
variableChanged_MouseState = [ false, false, false, false ];
variable_PlayerAccel = 10.;  // Acceleration, in tiles
variableDefault_PlayerAccel = 10.;  // Acceleration, in tiles
variableChanged_PlayerAccel = false;
variable_PlayerDecel = 0.899999976;  // A friction percentage
variableDefault_PlayerDecel = 0.899999976;  // A friction percentage
variableChanged_PlayerDecel = false;
variable_PlayerMaxSpeed = 7.;  // In tiles per second
variableDefault_PlayerMaxSpeed = 7.;  // In tiles per second
variableChanged_PlayerMaxSpeed = false;
variable_PlayerRadiusRender = 0.5;  // In tiles
variableDefault_PlayerRadiusRender = 0.5;  // In tiles
variableChanged_PlayerRadiusRender = false;
variable_PlayerRadiusCollision = 0.200000003;  // In tiles
variableDefault_PlayerRadiusCollision = 0.200000003;  // In tiles
variableChanged_PlayerRadiusCollision = false;
variable_PlayerBounce = 0.5;  // Bounce off obstacles velocity percentage
variableDefault_PlayerBounce = 0.5;  // Bounce off obstacles velocity percentage
variableChanged_PlayerBounce = false;
variable_PlayerShootDelay = 0.300000012;  // The time between the player being able to shoot, in seconds, when the mouse button is held down. Else it's as fast as the player can click
variableDefault_PlayerShootDelay = 0.300000012;  // The time between the player being able to shoot, in seconds, when the mouse button is held down. Else it's as fast as the player can click
variableChanged_PlayerShootDelay = false;
variable_PlayerShotLifetime = 2.;  // In seconds, how long a player shot bullet lives
variableDefault_PlayerShotLifetime = 2.;  // In seconds, how long a player shot bullet lives
variableChanged_PlayerShotLifetime = false;
variable_PlayerShotSpeed = 15.;  // In tiles per second
variableDefault_PlayerShotSpeed = 15.;  // In tiles per second
variableChanged_PlayerShotSpeed = false;
variable_PlayerMaxHP = 6;
variableDefault_PlayerMaxHP = 6;
variableChanged_PlayerMaxHP = false;
variable_PlayerInvulnTimer = 1.;  // In seconds
variableDefault_PlayerInvulnTimer = 1.;  // In seconds
variableChanged_PlayerInvulnTimer = false;
variable_BulletRadiusRender = 0.200000003;  // In Tiles
variableDefault_BulletRadiusRender = 0.200000003;  // In Tiles
variableChanged_BulletRadiusRender = false;
variable_BulletRadiusCollision = 0.0500000007;  // In Tiles
variableDefault_BulletRadiusCollision = 0.0500000007;  // In Tiles
variableChanged_BulletRadiusCollision = false;
variable_BulletBounce = 1.;  // Bounce off obstacles velocity percentage
variableDefault_BulletBounce = 1.;  // Bounce off obstacles velocity percentage
variableChanged_BulletBounce = false;
variable_EnemyRadiusRender = 0.5;  // In Tiles
variableDefault_EnemyRadiusRender = 0.5;  // In Tiles
variableChanged_EnemyRadiusRender = false;
variable_EnemyRadiusCollision = 0.300000012;  // In Tiles
variableDefault_EnemyRadiusCollision = 0.300000012;  // In Tiles
variableChanged_EnemyRadiusCollision = false;
variable_UFOSpeed = 5.;  // In tiles per second
variableDefault_UFOSpeed = 5.;  // In tiles per second
variableChanged_UFOSpeed = false;
variable_UFORotationSpeed = 1.;  // Radians per second.
variableDefault_UFORotationSpeed = 1.;  // Radians per second.
variableChanged_UFORotationSpeed = false;
variable_UFOShootRate = 1.;  // How many times a second
variableDefault_UFOShootRate = 1.;  // How many times a second
variableChanged_UFOShootRate = false;
variable_UFOShotLifetime = 2.;  // In seconds, how long a ufo shot bullet lives
variableDefault_UFOShotLifetime = 2.;  // In seconds, how long a ufo shot bullet lives
variableChanged_UFOShotLifetime = false;
variable_UFOShotSpeed = 5.;  // In tiles per second
variableDefault_UFOShotSpeed = 5.;  // In tiles per second
variableChanged_UFOShotSpeed = false;

// -------------------- Private Variables

variable_FrameIndex = 0;
variableDefault_FrameIndex = 0;
variableChanged_FrameIndex = false;
// -------------------- Structs

static StructOffsets_GameState =
{
    TileXY_0: 0,
    TileXY_1: 4,
    HasLaser: 8,
    RNGSeed: 12,
    PosXY_0: 16,
    PosXY_1: 20,
    Velocity_0: 24,
    Velocity_1: 28,
    Rotation: 32,
    Time: 36,
    ShotTimer: 40,
    HP: 44,
    InvulnTimer: 48,
    ShowingDialog: 52,
    Pad1_0: 56,
    Pad1_1: 60,
    _size: 64,
}

static StructOffsets_Bullet =
{
    Pos_0: 0,
    Pos_1: 4,
    Velocity_0: 8,
    Velocity_1: 12,
    Lifetime: 16,
    State: 20,
    Pad1_0: 24,
    Pad1_1: 28,
    _size: 32,
}

static StructOffsets_Enemy =
{
    Type: 0,
    _padding0: 4,
    Pos_0: 8,
    Pos_1: 12,
    State: 16,
    StateTimer: 20,
    RNGSeed: 24,
    Rotation: 28,
    HP: 32,
    MaxHP: 36,
    _padding1: 40,
    _padding2: 44,
    Pad1_0: 48,
    Pad1_1: 52,
    Pad1_2: 56,
    _padding3: 60,
    _size: 64,
}

static StructOffsets__Render_0CB =
{
    BulletBounce: 0,
    BulletRadiusCollision: 4,
    BulletRadiusRender: 8,
    EnemyRadiusCollision: 12,
    EnemyRadiusRender: 16,
    MaxBullets: 20,
    MaxEnemies: 24,
    PlayerAccel: 28,
    PlayerBounce: 32,
    PlayerDecel: 36,
    PlayerInvulnTimer: 40,
    PlayerMaxHP: 44,
    PlayerMaxSpeed: 48,
    PlayerRadiusCollision: 52,
    PlayerRadiusRender: 56,
    PlayerShootDelay: 60,
    PlayerShotLifetime: 64,
    PlayerShotSpeed: 68,
    RenderSize_0: 72,
    RenderSize_1: 76,
    UFORotationSpeed: 80,
    UFOShootRate: 84,
    UFOShotLifetime: 88,
    UFOShotSpeed: 92,
    UFOSpeed: 96,
    _padding0: 100,
    _padding1: 104,
    _padding2: 108,
    _size: 112,
}

static StructOffsets__Simulate_0CB =
{
    BulletBounce: 0,
    BulletRadiusCollision: 4,
    BulletRadiusRender: 8,
    EnemyRadiusCollision: 12,
    EnemyRadiusRender: 16,
    FrameIndex: 20,
    MaxBullets: 24,
    MaxEnemies: 28,
    MouseState_0: 32,
    MouseState_1: 36,
    MouseState_2: 40,
    MouseState_3: 44,
    PlayerAccel: 48,
    PlayerBounce: 52,
    PlayerDecel: 56,
    PlayerInvulnTimer: 60,
    PlayerMaxHP: 64,
    PlayerMaxSpeed: 68,
    PlayerRadiusCollision: 72,
    PlayerRadiusRender: 76,
    PlayerShootDelay: 80,
    PlayerShotLifetime: 84,
    PlayerShotSpeed: 88,
    _padding0: 92,
    RenderSize_0: 96,
    RenderSize_1: 100,
    UFORotationSpeed: 104,
    UFOShootRate: 108,
    UFOShotLifetime: 112,
    UFOShotSpeed: 116,
    UFOSpeed: 120,
    UnstickDown: 124,
    UnstickLeft: 128,
    UnstickRight: 132,
    UnstickUp: 136,
    iTimeDelta: 140,
    _size: 144,
}

static StructOffsets_Enemy_Unpadded =
{
    Type: 0,
    Pos_0: 4,
    Pos_1: 8,
    State: 12,
    StateTimer: 16,
    RNGSeed: 20,
    Rotation: 24,
    HP: 28,
    MaxHP: 32,
    Pad1_0: 36,
    Pad1_1: 40,
    Pad1_2: 44,
    _size: 48,
}


async SetVarsBefore()
{

}

async SetVarsAfter()
{
    {
        this.variableChanged_FrameIndex = true;
        this.variable_FrameIndex = this.variable_FrameIndex + 1;
    }


}

async ValidateImports()
{
    return true;
}

async Init(device, encoder, useBlockingAPIs)
{
    // Handle (re)creation of texture Color
    {
        const baseSize = [ this.variable_RenderSize[0], this.variable_RenderSize[1], 1];
        const desiredSize = [
            Math.floor(((parseInt(baseSize[0]) + 0) * 1) / 1) + 0,
            Math.floor(((parseInt(baseSize[1]) + 0) * 1) / 1) + 0,
            Math.floor(((parseInt(baseSize[2]) + 0) * 1) / 1) + 0
        ];
        const desiredFormat = "rgba8unorm-srgb";
        if (this.texture_Color !== null && (this.texture_Color_format != desiredFormat || this.texture_Color_size[0] != desiredSize[0] || this.texture_Color_size[1] != desiredSize[1] || this.texture_Color_size[2] != desiredSize[2]))
        {
            this.texture_Color.destroy();
            this.texture_Color = null;
        }

        if (this.texture_Color === null)
        {
            this.texture_Color_size = desiredSize.slice();
            this.texture_Color_format = desiredFormat;

            let viewFormats = [];
            if (Shared.IsSRGBFormat(this.texture_Color_format))
                viewFormats.push(this.texture_Color_format);

            this.texture_Color = device.createTexture({
                label: "texture LozInSpace.Color",
                size: this.texture_Color_size,
                format: Shared.GetNonSRGBFormat(this.texture_Color_format),
                usage: this.texture_Color_usageFlags,
                viewFormats: viewFormats,
            });
        }
    }

    // Handle (re)creation of buffer GameState
    {
        const baseCount = 1;
        const desiredCount = Math.floor(((parseInt(baseCount) + 0 ) * 1) / 1) + 0;
        const desiredStride = 64;
        if (this.buffer_GameState !== null && (this.buffer_GameState_count != desiredCount || this.buffer_GameState_stride != desiredStride))
        {
            this.buffer_GameState.destroy();
            this.buffer_GameState = null;
        }

        if (this.buffer_GameState === null)
        {
            this.buffer_GameState_count = desiredCount;
            this.buffer_GameState_stride = desiredStride;
            this.buffer_GameState = device.createBuffer({
                label: "buffer LozInSpace.GameState",
                size: Shared.Align(16, this.buffer_GameState_count * this.buffer_GameState_stride),
                usage: this.buffer_GameState_usageFlags,
            });
        }
    }

    // Handle (re)creation of buffer Keys
    {
        const baseCount = 1;
        const desiredCount = Math.floor(((parseInt(baseCount) + 0 ) * 512) / 1) + 0;
        const desiredStride = 4;
        if (this.buffer_Keys !== null && (this.buffer_Keys_count != desiredCount || this.buffer_Keys_stride != desiredStride))
        {
            this.buffer_Keys.destroy();
            this.buffer_Keys = null;
        }

        if (this.buffer_Keys === null)
        {
            this.buffer_Keys_count = desiredCount;
            this.buffer_Keys_stride = desiredStride;
            this.buffer_Keys = device.createBuffer({
                label: "buffer LozInSpace.Keys",
                size: Shared.Align(16, this.buffer_Keys_count * this.buffer_Keys_stride),
                usage: this.buffer_Keys_usageFlags,
            });
        }
    }

    // Handle (re)creation of buffer Bullets
    {
        const baseCount = this.variable_MaxBullets;
        const desiredCount = Math.floor(((parseInt(baseCount) + 0 ) * 1) / 1) + 0;
        const desiredStride = 32;
        if (this.buffer_Bullets !== null && (this.buffer_Bullets_count != desiredCount || this.buffer_Bullets_stride != desiredStride))
        {
            this.buffer_Bullets.destroy();
            this.buffer_Bullets = null;
        }

        if (this.buffer_Bullets === null)
        {
            this.buffer_Bullets_count = desiredCount;
            this.buffer_Bullets_stride = desiredStride;
            this.buffer_Bullets = device.createBuffer({
                label: "buffer LozInSpace.Bullets",
                size: Shared.Align(16, this.buffer_Bullets_count * this.buffer_Bullets_stride),
                usage: this.buffer_Bullets_usageFlags,
            });
        }
    }

    // Handle (re)creation of buffer Enemies
    {
        const baseCount = this.variable_MaxEnemies;
        const desiredCount = Math.floor(((parseInt(baseCount) + 0 ) * 1) / 1) + 0;
        const desiredStride = 64;
        if (this.buffer_Enemies !== null && (this.buffer_Enemies_count != desiredCount || this.buffer_Enemies_stride != desiredStride))
        {
            this.buffer_Enemies.destroy();
            this.buffer_Enemies = null;
        }

        if (this.buffer_Enemies === null)
        {
            this.buffer_Enemies_count = desiredCount;
            this.buffer_Enemies_stride = desiredStride;
            this.buffer_Enemies = device.createBuffer({
                label: "buffer LozInSpace.Enemies",
                size: Shared.Align(16, this.buffer_Enemies_count * this.buffer_Enemies_stride),
                usage: this.buffer_Enemies_usageFlags,
            });
        }
    }

    // Handle (re)creation of texture Render_color_ReadOnly
    {
        const baseSize = this.texture_Color_size.slice();
        const desiredSize = [
            Math.floor(((parseInt(baseSize[0]) + 0) * 1) / 1) + 0,
            Math.floor(((parseInt(baseSize[1]) + 0) * 1) / 1) + 0,
            Math.floor(((parseInt(baseSize[2]) + 0) * 1) / 1) + 0
        ];
        const desiredFormat = this.texture_Color_format;
        if (this.texture_Render_color_ReadOnly !== null && (this.texture_Render_color_ReadOnly_format != desiredFormat || this.texture_Render_color_ReadOnly_size[0] != desiredSize[0] || this.texture_Render_color_ReadOnly_size[1] != desiredSize[1] || this.texture_Render_color_ReadOnly_size[2] != desiredSize[2]))
        {
            this.texture_Render_color_ReadOnly.destroy();
            this.texture_Render_color_ReadOnly = null;
        }

        if (this.texture_Render_color_ReadOnly === null)
        {
            this.texture_Render_color_ReadOnly_size = desiredSize.slice();
            this.texture_Render_color_ReadOnly_format = desiredFormat;

            let viewFormats = [];
            if (Shared.IsSRGBFormat(this.texture_Render_color_ReadOnly_format))
                viewFormats.push(this.texture_Render_color_ReadOnly_format);

            this.texture_Render_color_ReadOnly = device.createTexture({
                label: "texture LozInSpace.Render_color_ReadOnly",
                size: this.texture_Render_color_ReadOnly_size,
                format: Shared.GetNonSRGBFormat(this.texture_Render_color_ReadOnly_format),
                usage: this.texture_Render_color_ReadOnly_usageFlags,
                viewFormats: viewFormats,
            });
        }
    }

    // Load texture _loadedTexture_0 from "art/kenney_skyboxes-space/skyboxes/skybox-space-nebula.png"
    if (this.texture__loadedTexture_0 === null)
    {
        const loadedTex = await Shared.CreateTextureWithPNG(device, "./assets/art/kenney_skyboxes-space/skyboxes/skybox-space-nebula.png", this.texture__loadedTexture_0_usageFlags, "2d");
        this.texture__loadedTexture_0 = loadedTex.texture;
        this.texture__loadedTexture_0_size = loadedTex.size;
        this.texture__loadedTexture_0_format = "rgba8unorm-srgb";
        this.texture__loadedTexture_0_usageFlags = loadedTex.usageFlags;
    }
    // Load texture _loadedTexture_1 from "art/kenney_platformer-art-requests/tiles/%i.png"
    if (this.texture__loadedTexture_1 === null)
    {
        const loadedTex = await Shared.CreateTextureWithPNG(device, "./assets/art/kenney_platformer-art-requests/tiles/%i.png", this.texture__loadedTexture_1_usageFlags, "2d");
        this.texture__loadedTexture_1 = loadedTex.texture;
        this.texture__loadedTexture_1_size = loadedTex.size;
        this.texture__loadedTexture_1_format = "rgba8unorm-srgb";
        this.texture__loadedTexture_1_usageFlags = loadedTex.usageFlags;
    }
    // Load texture _loadedTexture_2 from "art/kenney_space-shooter-remastered/png/playership1_green.png"
    if (this.texture__loadedTexture_2 === null)
    {
        const loadedTex = await Shared.CreateTextureWithPNG(device, "./assets/art/kenney_space-shooter-remastered/png/playership1_green.png", this.texture__loadedTexture_2_usageFlags, "2d");
        this.texture__loadedTexture_2 = loadedTex.texture;
        this.texture__loadedTexture_2_size = loadedTex.size;
        this.texture__loadedTexture_2_format = "rgba8unorm-srgb";
        this.texture__loadedTexture_2_usageFlags = loadedTex.usageFlags;
    }
    // Load texture _loadedTexture_3 from "art/intro.png"
    if (this.texture__loadedTexture_3 === null)
    {
        const loadedTex = await Shared.CreateTextureWithPNG(device, "./assets/art/intro.png", this.texture__loadedTexture_3_usageFlags, "2d");
        this.texture__loadedTexture_3 = loadedTex.texture;
        this.texture__loadedTexture_3_size = loadedTex.size;
        this.texture__loadedTexture_3_format = "rgba8unorm-srgb";
        this.texture__loadedTexture_3_usageFlags = loadedTex.usageFlags;
    }
    // Load texture _loadedTexture_4 from "art/outro.png"
    if (this.texture__loadedTexture_4 === null)
    {
        const loadedTex = await Shared.CreateTextureWithPNG(device, "./assets/art/outro.png", this.texture__loadedTexture_4_usageFlags, "2d");
        this.texture__loadedTexture_4 = loadedTex.texture;
        this.texture__loadedTexture_4_size = loadedTex.size;
        this.texture__loadedTexture_4_format = "rgba8unorm-srgb";
        this.texture__loadedTexture_4_usageFlags = loadedTex.usageFlags;
    }
    // Load texture _loadedTexture_5 from "art/kenney_space-shooter-remastered/png/ufored.png"
    if (this.texture__loadedTexture_5 === null)
    {
        const loadedTex = await Shared.CreateTextureWithPNG(device, "./assets/art/kenney_space-shooter-remastered/png/ufored.png", this.texture__loadedTexture_5_usageFlags, "2d");
        this.texture__loadedTexture_5 = loadedTex.texture;
        this.texture__loadedTexture_5_size = loadedTex.size;
        this.texture__loadedTexture_5_format = "rgba8unorm-srgb";
        this.texture__loadedTexture_5_usageFlags = loadedTex.usageFlags;
    }
    // Load texture _loadedTexture_6 from "map.png"
    if (this.texture__loadedTexture_6 === null)
    {
        const loadedTex = await Shared.CreateTextureWithPNG(device, "./assets/map.png", this.texture__loadedTexture_6_usageFlags, "2d");
        this.texture__loadedTexture_6 = loadedTex.texture;
        this.texture__loadedTexture_6_size = loadedTex.size;
        this.texture__loadedTexture_6_format = "rgba8unorm";
        this.texture__loadedTexture_6_usageFlags = loadedTex.usageFlags;
    }
    // (Re)create compute shader Simulate
    {
        const bindGroupEntries =
        [
            {
                // gameState
                binding: 0,
                visibility: GPUShaderStage.COMPUTE,
                buffer: { type: "storage" }
            },
            {
                // Keys
                binding: 1,
                visibility: GPUShaderStage.COMPUTE,
                buffer: { type: "read-only-storage" }
            },
            {
                // Bullets
                binding: 2,
                visibility: GPUShaderStage.COMPUTE,
                buffer: { type: "storage" }
            },
            {
                // Enemies
                binding: 3,
                visibility: GPUShaderStage.COMPUTE,
                buffer: { type: "storage" }
            },
            {
                // _loadedTexture_6
                binding: 4,
                visibility: GPUShaderStage.COMPUTE,
                texture : { viewDimension: "2d", sampleType: Shared.GetTextureFormatInfo(this.texture__loadedTexture_6_format).sampleType }
            },
            {
                // _Simulate_0CB
                binding: 5,
                visibility: GPUShaderStage.COMPUTE,
                buffer: { type: "uniform" }
            },
        ];

        let hashString = JSON.stringify(bindGroupEntries);
        const newHash = hashString.hashCode();

        if (this.ShaderModule_Compute_Simulate === null || newHash !== this.Hash_Compute_Simulate)
        {
            this.Hash_Compute_Simulate = newHash;

            let shaderCode = class_LozInSpace.ShaderCode_Simulate_Simulate_0;

            this.ShaderModule_Compute_Simulate = device.createShaderModule({ code: shaderCode, label: "Compute Shader Simulate"});
            this.BindGroupLayout_Compute_Simulate = device.createBindGroupLayout({
                label: "Compute Bind Group Layout Simulate",
                entries: bindGroupEntries
            });

            this.PipelineLayout_Compute_Simulate = device.createPipelineLayout({
                label: "Compute Pipeline Layout Simulate",
                bindGroupLayouts: [this.BindGroupLayout_Compute_Simulate],
            });

            if (useBlockingAPIs)
            {
                this.Pipeline_Compute_Simulate = device.createComputePipeline({
                    label: "Compute Pipeline Simulate",
                    layout: this.PipelineLayout_Compute_Simulate,
                    compute: {
                        module: this.ShaderModule_Compute_Simulate,
                        entryPoint: "mainSim",
                    }
                });
            }
            else
            {
                this.loadingPromises.add("Simulate");

                device.createComputePipelineAsync({
                    label: "Compute Pipeline Simulate",
                    layout: this.PipelineLayout_Compute_Simulate,
                    compute: {
                        module: this.ShaderModule_Compute_Simulate,
                        entryPoint: "mainSim",
                    }
                }).then( handle => { this.Pipeline_Compute_Simulate = handle; this.loadingPromises.delete("Simulate"); } );
            }
        }
    }

    // (Re)create compute shader Render
    {
        const bindGroupEntries =
        [
            {
                // color
                binding: 0,
                visibility: GPUShaderStage.COMPUTE,
                storageTexture : { access: "write-only", format: Shared.GetNonSRGBFormat(this.texture_Color_format), viewDimension: "2d" }
            },
            {
                // gameState
                binding: 1,
                visibility: GPUShaderStage.COMPUTE,
                buffer: { type: "read-only-storage" }
            },
            {
                // Bullets
                binding: 2,
                visibility: GPUShaderStage.COMPUTE,
                buffer: { type: "read-only-storage" }
            },
            {
                // Enemies
                binding: 3,
                visibility: GPUShaderStage.COMPUTE,
                buffer: { type: "read-only-storage" }
            },
            {
                // colorReadOnly
                binding: 4,
                visibility: GPUShaderStage.COMPUTE,
                storageTexture : { access: "read-only", format: Shared.GetNonSRGBFormat(this.texture_Render_color_ReadOnly_format), viewDimension: "2d" }
            },
            {
                // _loadedTexture_0
                binding: 5,
                visibility: GPUShaderStage.COMPUTE,
                texture : { viewDimension: "2d", sampleType: Shared.GetTextureFormatInfo(this.texture__loadedTexture_0_format).sampleType }
            },
            {
                // _loadedTexture_1
                binding: 6,
                visibility: GPUShaderStage.COMPUTE,
                texture : { viewDimension: "2d-array", sampleType: Shared.GetTextureFormatInfo(this.texture__loadedTexture_1_format).sampleType }
            },
            {
                // _loadedTexture_2
                binding: 7,
                visibility: GPUShaderStage.COMPUTE,
                texture : { viewDimension: "2d", sampleType: Shared.GetTextureFormatInfo(this.texture__loadedTexture_2_format).sampleType }
            },
            {
                // _loadedTexture_3
                binding: 8,
                visibility: GPUShaderStage.COMPUTE,
                texture : { viewDimension: "2d", sampleType: Shared.GetTextureFormatInfo(this.texture__loadedTexture_3_format).sampleType }
            },
            {
                // _loadedTexture_4
                binding: 9,
                visibility: GPUShaderStage.COMPUTE,
                texture : { viewDimension: "2d", sampleType: Shared.GetTextureFormatInfo(this.texture__loadedTexture_4_format).sampleType }
            },
            {
                // _loadedTexture_5
                binding: 10,
                visibility: GPUShaderStage.COMPUTE,
                texture : { viewDimension: "2d", sampleType: Shared.GetTextureFormatInfo(this.texture__loadedTexture_5_format).sampleType }
            },
            {
                // _loadedTexture_6
                binding: 11,
                visibility: GPUShaderStage.COMPUTE,
                texture : { viewDimension: "2d", sampleType: Shared.GetTextureFormatInfo(this.texture__loadedTexture_6_format).sampleType }
            },
            {
                // _Render_0CB
                binding: 12,
                visibility: GPUShaderStage.COMPUTE,
                buffer: { type: "uniform" }
            },
            {
                // linearClampSampler
                binding: 13,
                visibility: GPUShaderStage.COMPUTE,
                sampler: { },
            },
            {
                // linearWrapSampler
                binding: 14,
                visibility: GPUShaderStage.COMPUTE,
                sampler: { },
            },
        ];

        let hashString = JSON.stringify(bindGroupEntries);
        const newHash = hashString.hashCode();

        if (this.ShaderModule_Compute_Render === null || newHash !== this.Hash_Compute_Render)
        {
            this.Hash_Compute_Render = newHash;

            let shaderCode = class_LozInSpace.ShaderCode_Render_Render_0;
            shaderCode = shaderCode.replace("/*(color_format)*/", Shared.GetNonSRGBFormat(this.texture_Color_format));
            shaderCode = shaderCode.replace("/*(colorReadOnly_format)*/", Shared.GetNonSRGBFormat(this.texture_Render_color_ReadOnly_format));

            this.ShaderModule_Compute_Render = device.createShaderModule({ code: shaderCode, label: "Compute Shader Render"});
            this.BindGroupLayout_Compute_Render = device.createBindGroupLayout({
                label: "Compute Bind Group Layout Render",
                entries: bindGroupEntries
            });

            this.PipelineLayout_Compute_Render = device.createPipelineLayout({
                label: "Compute Pipeline Layout Render",
                bindGroupLayouts: [this.BindGroupLayout_Compute_Render],
            });

            if (useBlockingAPIs)
            {
                this.Pipeline_Compute_Render = device.createComputePipeline({
                    label: "Compute Pipeline Render",
                    layout: this.PipelineLayout_Compute_Render,
                    compute: {
                        module: this.ShaderModule_Compute_Render,
                        entryPoint: "mainRender",
                    }
                });
            }
            else
            {
                this.loadingPromises.add("Render");

                device.createComputePipelineAsync({
                    label: "Compute Pipeline Render",
                    layout: this.PipelineLayout_Compute_Render,
                    compute: {
                        module: this.ShaderModule_Compute_Render,
                        entryPoint: "mainRender",
                    }
                }).then( handle => { this.Pipeline_Compute_Render = handle; this.loadingPromises.delete("Render"); } );
            }
        }
    }

}

async FillEncoder(device, encoder)
{
    encoder.pushDebugGroup("LozInSpace.Color");

    encoder.popDebugGroup(); // "LozInSpace.Color"

    encoder.pushDebugGroup("LozInSpace.GameState");

    encoder.popDebugGroup(); // "LozInSpace.GameState"

    encoder.pushDebugGroup("LozInSpace.Keys");

    encoder.popDebugGroup(); // "LozInSpace.Keys"

    encoder.pushDebugGroup("LozInSpace.Bullets");

    encoder.popDebugGroup(); // "LozInSpace.Bullets"

    encoder.pushDebugGroup("LozInSpace.Enemies");

    encoder.popDebugGroup(); // "LozInSpace.Enemies"

    encoder.pushDebugGroup("LozInSpace.Render_color_ReadOnly");

    encoder.popDebugGroup(); // "LozInSpace.Render_color_ReadOnly"

    encoder.pushDebugGroup("LozInSpace.Copy_Render_color");

    // Copy texture Color to texture Render_color_ReadOnly
    {
        const numMips = Math.min(this.texture_Color.mipLevelCount, this.texture_Render_color_ReadOnly.mipLevelCount);

        for (let mipIndex = 0; mipIndex < numMips; ++mipIndex)
        {
            const mipWidth = Math.max(this.texture_Color.width >> mipIndex, 1);
            const mipHeight = Math.max(this.texture_Color.height >> mipIndex, 1);
            let mipDepth = this.texture_Color.depthOrArrayLayers;

            if (this.texture_Color.dimension == "3d")
                mipDepth = Math.max(mipDepth >> mipIndex, 1);

            encoder.copyTextureToTexture(
                { texture: this.texture_Color, mipLevel: mipIndex },
                { texture: this.texture_Render_color_ReadOnly, mipLevel: mipIndex },
                {
                    width: mipWidth,
                    height: mipHeight,
                    depthOrArrayLayers: mipDepth,
                }
            );
        }
    }

    encoder.popDebugGroup(); // "LozInSpace.Copy_Render_color"

    encoder.pushDebugGroup("LozInSpace._loadedTexture_0");

    encoder.popDebugGroup(); // "LozInSpace._loadedTexture_0"

    encoder.pushDebugGroup("LozInSpace._loadedTexture_1");

    encoder.popDebugGroup(); // "LozInSpace._loadedTexture_1"

    encoder.pushDebugGroup("LozInSpace._loadedTexture_2");

    encoder.popDebugGroup(); // "LozInSpace._loadedTexture_2"

    encoder.pushDebugGroup("LozInSpace._loadedTexture_3");

    encoder.popDebugGroup(); // "LozInSpace._loadedTexture_3"

    encoder.pushDebugGroup("LozInSpace._loadedTexture_4");

    encoder.popDebugGroup(); // "LozInSpace._loadedTexture_4"

    encoder.pushDebugGroup("LozInSpace._loadedTexture_5");

    encoder.popDebugGroup(); // "LozInSpace._loadedTexture_5"

    encoder.pushDebugGroup("LozInSpace._loadedTexture_6");

    encoder.popDebugGroup(); // "LozInSpace._loadedTexture_6"

    encoder.pushDebugGroup("LozInSpace._Render_0CB");

    // Create constant buffer _Render_0CB
    if (this.constantBuffer__Render_0CB === null)
    {
        this.constantBuffer__Render_0CB = device.createBuffer({
            label: "LozInSpace._Render_0CB",
            size: Shared.Align(16, this.constructor.StructOffsets__Render_0CB._size),
            usage: this.constantBuffer__Render_0CB_usageFlags,
        });
    }

    // Upload values to constant buffer _Render_0CB
    {
        const bufferCPU = new ArrayBuffer(Shared.Align(16, this.constructor.StructOffsets__Render_0CB._size));
        const view = new DataView(bufferCPU);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.BulletBounce, this.variable_BulletBounce, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.BulletRadiusCollision, this.variable_BulletRadiusCollision, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.BulletRadiusRender, this.variable_BulletRadiusRender, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.EnemyRadiusCollision, this.variable_EnemyRadiusCollision, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.EnemyRadiusRender, this.variable_EnemyRadiusRender, true);
        view.setUint32(this.constructor.StructOffsets__Render_0CB.MaxBullets, this.variable_MaxBullets, true);
        view.setUint32(this.constructor.StructOffsets__Render_0CB.MaxEnemies, this.variable_MaxEnemies, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.PlayerAccel, this.variable_PlayerAccel, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.PlayerBounce, this.variable_PlayerBounce, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.PlayerDecel, this.variable_PlayerDecel, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.PlayerInvulnTimer, this.variable_PlayerInvulnTimer, true);
        view.setUint32(this.constructor.StructOffsets__Render_0CB.PlayerMaxHP, this.variable_PlayerMaxHP, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.PlayerMaxSpeed, this.variable_PlayerMaxSpeed, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.PlayerRadiusCollision, this.variable_PlayerRadiusCollision, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.PlayerRadiusRender, this.variable_PlayerRadiusRender, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.PlayerShootDelay, this.variable_PlayerShootDelay, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.PlayerShotLifetime, this.variable_PlayerShotLifetime, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.PlayerShotSpeed, this.variable_PlayerShotSpeed, true);
        view.setUint32(this.constructor.StructOffsets__Render_0CB.RenderSize_0, this.variable_RenderSize[0], true);
        view.setUint32(this.constructor.StructOffsets__Render_0CB.RenderSize_1, this.variable_RenderSize[1], true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.UFORotationSpeed, this.variable_UFORotationSpeed, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.UFOShootRate, this.variable_UFOShootRate, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.UFOShotLifetime, this.variable_UFOShotLifetime, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.UFOShotSpeed, this.variable_UFOShotSpeed, true);
        view.setFloat32(this.constructor.StructOffsets__Render_0CB.UFOSpeed, this.variable_UFOSpeed, true);
        device.queue.writeBuffer(this.constantBuffer__Render_0CB, 0, bufferCPU);
    }

    encoder.popDebugGroup(); // "LozInSpace._Render_0CB"

    encoder.pushDebugGroup("LozInSpace._Simulate_0CB");

    // Create constant buffer _Simulate_0CB
    if (this.constantBuffer__Simulate_0CB === null)
    {
        this.constantBuffer__Simulate_0CB = device.createBuffer({
            label: "LozInSpace._Simulate_0CB",
            size: Shared.Align(16, this.constructor.StructOffsets__Simulate_0CB._size),
            usage: this.constantBuffer__Simulate_0CB_usageFlags,
        });
    }

    // Upload values to constant buffer _Simulate_0CB
    {
        const bufferCPU = new ArrayBuffer(Shared.Align(16, this.constructor.StructOffsets__Simulate_0CB._size));
        const view = new DataView(bufferCPU);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.BulletBounce, this.variable_BulletBounce, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.BulletRadiusCollision, this.variable_BulletRadiusCollision, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.BulletRadiusRender, this.variable_BulletRadiusRender, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.EnemyRadiusCollision, this.variable_EnemyRadiusCollision, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.EnemyRadiusRender, this.variable_EnemyRadiusRender, true);
        view.setUint32(this.constructor.StructOffsets__Simulate_0CB.FrameIndex, this.variable_FrameIndex, true);
        view.setUint32(this.constructor.StructOffsets__Simulate_0CB.MaxBullets, this.variable_MaxBullets, true);
        view.setUint32(this.constructor.StructOffsets__Simulate_0CB.MaxEnemies, this.variable_MaxEnemies, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.MouseState_0, this.variable_MouseState[0], true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.MouseState_1, this.variable_MouseState[1], true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.MouseState_2, this.variable_MouseState[2], true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.MouseState_3, this.variable_MouseState[3], true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.PlayerAccel, this.variable_PlayerAccel, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.PlayerBounce, this.variable_PlayerBounce, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.PlayerDecel, this.variable_PlayerDecel, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.PlayerInvulnTimer, this.variable_PlayerInvulnTimer, true);
        view.setUint32(this.constructor.StructOffsets__Simulate_0CB.PlayerMaxHP, this.variable_PlayerMaxHP, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.PlayerMaxSpeed, this.variable_PlayerMaxSpeed, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.PlayerRadiusCollision, this.variable_PlayerRadiusCollision, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.PlayerRadiusRender, this.variable_PlayerRadiusRender, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.PlayerShootDelay, this.variable_PlayerShootDelay, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.PlayerShotLifetime, this.variable_PlayerShotLifetime, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.PlayerShotSpeed, this.variable_PlayerShotSpeed, true);
        view.setUint32(this.constructor.StructOffsets__Simulate_0CB.RenderSize_0, this.variable_RenderSize[0], true);
        view.setUint32(this.constructor.StructOffsets__Simulate_0CB.RenderSize_1, this.variable_RenderSize[1], true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.UFORotationSpeed, this.variable_UFORotationSpeed, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.UFOShootRate, this.variable_UFOShootRate, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.UFOShotLifetime, this.variable_UFOShotLifetime, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.UFOShotSpeed, this.variable_UFOShotSpeed, true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.UFOSpeed, this.variable_UFOSpeed, true);
        view.setUint32(this.constructor.StructOffsets__Simulate_0CB.UnstickDown, (this.variable_UnstickDown === true ? 1 : 0), true);
        view.setUint32(this.constructor.StructOffsets__Simulate_0CB.UnstickLeft, (this.variable_UnstickLeft === true ? 1 : 0), true);
        view.setUint32(this.constructor.StructOffsets__Simulate_0CB.UnstickRight, (this.variable_UnstickRight === true ? 1 : 0), true);
        view.setUint32(this.constructor.StructOffsets__Simulate_0CB.UnstickUp, (this.variable_UnstickUp === true ? 1 : 0), true);
        view.setFloat32(this.constructor.StructOffsets__Simulate_0CB.iTimeDelta, this.variable_iTimeDelta, true);
        device.queue.writeBuffer(this.constantBuffer__Simulate_0CB, 0, bufferCPU);
    }

    encoder.popDebugGroup(); // "LozInSpace._Simulate_0CB"

    encoder.pushDebugGroup("LozInSpace.Simulate");

    // Run compute shader Simulate
    {
        const bindGroup = device.createBindGroup({
            label: "Compute Bind Group Simulate",
            layout: this.BindGroupLayout_Compute_Simulate,
            entries: [
                {
                    // gameState
                    binding: 0,
                    resource: { buffer: this.buffer_GameState }
                },
                {
                    // Keys
                    binding: 1,
                    resource: { buffer: this.buffer_Keys }
                },
                {
                    // Bullets
                    binding: 2,
                    resource: { buffer: this.buffer_Bullets }
                },
                {
                    // Enemies
                    binding: 3,
                    resource: { buffer: this.buffer_Enemies }
                },
                {
                    // _loadedTexture_6
                    binding: 4,
                    resource: this.texture__loadedTexture_6.createView({ dimension: "2d", format: this.texture__loadedTexture_6_format, usage: GPUTextureUsage.TEXTURE_BINDING })
                },
                {
                    // _Simulate_0CB
                    binding: 5,
                    resource: { buffer: this.constantBuffer__Simulate_0CB }
                },
            ]
        });

        // Calculate dispatch size
        const baseDispatchSize = [1, 1, 1];
        const dispatchSize = [
            Math.floor((Math.floor(((parseInt(baseDispatchSize[0]) + 0) * 1) / 1) + 0 + 8 - 1) / 8),
            Math.floor((Math.floor(((parseInt(baseDispatchSize[1]) + 0) * 1) / 1) + 0 + 8 - 1) / 8),
            Math.floor((Math.floor(((parseInt(baseDispatchSize[2]) + 0) * 1) / 1) + 0 + 1 - 1) / 1)
        ];

        if (this.Pipeline_Compute_Simulate !== null)
        {
            const computePass = encoder.beginComputePass();
                computePass.setPipeline(this.Pipeline_Compute_Simulate);
                computePass.setBindGroup(0, bindGroup);
                computePass.dispatchWorkgroups(dispatchSize[0], dispatchSize[1], dispatchSize[2]);
            computePass.end();
        }
    }

    encoder.popDebugGroup(); // "LozInSpace.Simulate"

    encoder.pushDebugGroup("LozInSpace.Render");

    // Run compute shader Render
    {
        const bindGroup = device.createBindGroup({
            label: "Compute Bind Group Render",
            layout: this.BindGroupLayout_Compute_Render,
            entries: [
                {
                    // color
                    binding: 0,
                    resource: this.texture_Color.createView({ dimension: "2d", mipLevelCount: 1, baseMipLevel: 0 })
                },
                {
                    // gameState
                    binding: 1,
                    resource: { buffer: this.buffer_GameState }
                },
                {
                    // Bullets
                    binding: 2,
                    resource: { buffer: this.buffer_Bullets }
                },
                {
                    // Enemies
                    binding: 3,
                    resource: { buffer: this.buffer_Enemies }
                },
                {
                    // colorReadOnly
                    binding: 4,
                    resource: this.texture_Render_color_ReadOnly.createView({ dimension: "2d", mipLevelCount: 1, baseMipLevel: 0 })
                },
                {
                    // _loadedTexture_0
                    binding: 5,
                    resource: this.texture__loadedTexture_0.createView({ dimension: "2d", format: this.texture__loadedTexture_0_format, usage: GPUTextureUsage.TEXTURE_BINDING })
                },
                {
                    // _loadedTexture_1
                    binding: 6,
                    resource: this.texture__loadedTexture_1.createView({ dimension: "2d-array", format: this.texture__loadedTexture_1_format, usage: GPUTextureUsage.TEXTURE_BINDING })
                },
                {
                    // _loadedTexture_2
                    binding: 7,
                    resource: this.texture__loadedTexture_2.createView({ dimension: "2d", format: this.texture__loadedTexture_2_format, usage: GPUTextureUsage.TEXTURE_BINDING })
                },
                {
                    // _loadedTexture_3
                    binding: 8,
                    resource: this.texture__loadedTexture_3.createView({ dimension: "2d", format: this.texture__loadedTexture_3_format, usage: GPUTextureUsage.TEXTURE_BINDING })
                },
                {
                    // _loadedTexture_4
                    binding: 9,
                    resource: this.texture__loadedTexture_4.createView({ dimension: "2d", format: this.texture__loadedTexture_4_format, usage: GPUTextureUsage.TEXTURE_BINDING })
                },
                {
                    // _loadedTexture_5
                    binding: 10,
                    resource: this.texture__loadedTexture_5.createView({ dimension: "2d", format: this.texture__loadedTexture_5_format, usage: GPUTextureUsage.TEXTURE_BINDING })
                },
                {
                    // _loadedTexture_6
                    binding: 11,
                    resource: this.texture__loadedTexture_6.createView({ dimension: "2d", format: this.texture__loadedTexture_6_format, usage: GPUTextureUsage.TEXTURE_BINDING })
                },
                {
                    // _Render_0CB
                    binding: 12,
                    resource: { buffer: this.constantBuffer__Render_0CB }
                },
                {
                    // linearClampSampler
                    binding: 13,
                    resource: device.createSampler({
                        label: "Sampler linearClampSampler",
                        addressModeU: "clamp-to-edge",
                        addressModeV: "clamp-to-edge",
                        addressModeW: "clamp-to-edge",
                        magFilter: "linear",
                        minFilter: "linear",
                        mipmapFilter: "linear",
                    }),
                },
                {
                    // linearWrapSampler
                    binding: 14,
                    resource: device.createSampler({
                        label: "Sampler linearWrapSampler",
                        addressModeU: "repeat",
                        addressModeV: "repeat",
                        addressModeW: "repeat",
                        magFilter: "linear",
                        minFilter: "linear",
                        mipmapFilter: "linear",
                    }),
                },
            ]
        });

        // Calculate dispatch size
        const baseDispatchSize = this.texture_Color_size;
        const dispatchSize = [
            Math.floor((Math.floor(((parseInt(baseDispatchSize[0]) + 0) * 1) / 1) + 0 + 8 - 1) / 8),
            Math.floor((Math.floor(((parseInt(baseDispatchSize[1]) + 0) * 1) / 1) + 0 + 8 - 1) / 8),
            Math.floor((Math.floor(((parseInt(baseDispatchSize[2]) + 0) * 1) / 1) + 0 + 1 - 1) / 1)
        ];

        if (this.Pipeline_Compute_Render !== null)
        {
            const computePass = encoder.beginComputePass();
                computePass.setPipeline(this.Pipeline_Compute_Render);
                computePass.setBindGroup(0, bindGroup);
                computePass.dispatchWorkgroups(dispatchSize[0], dispatchSize[1], dispatchSize[2]);
            computePass.end();
        }
    }

    encoder.popDebugGroup(); // "LozInSpace.Render"

}

/*
When useBlockingAPIs is false, this function works differently:
1) When first called, it does frame start SetVariables, and starts asynchronous operations.
2) If any async operations are in flight, it exits out.
3) When this function is called again, if there are still async operations in flight it will do nothing.
4) if there are not async operations in flight, it will add passes to the encoder and do end frame SetVariables.

This dance is needed because we don't want to block the main thread in browsers.
However, some logic in the render graph may only happen during the first execution (driven by variables) which
could cause it never to happen if the async operation took longer than one Execute() call, and the start frame
set variables were allowed to be called more than once before execution, or the end frame variables were allowed
to be called at all.

When useBlockingAPIs is true, this function does everything every frame, blocking as needed.
Node.js has useBlockingAPIs=true to simplify logic. Node has no shader compilation timeouts, unlike the browser.

*/
async Execute(device, encoder, useBlockingAPIs = false)
{
    // Always make sure we have our required imported resources
    if (!await this.ValidateImports())
        return false;

    // If we are waiting on promises it means we've already done these steps and are waiting for the promises to be done
    if (!this.waitingOnPromises)
    {
        await this.SetVarsBefore();
        await this.Init(device, encoder, useBlockingAPIs);
    }

    // If we are waiting on promises, remember that and exit out
    if (this.loadingPromises.size > 0)
    {
        this.waitingOnPromises = true;
        return true;
    }
    this.waitingOnPromises = false;

    // If we got here, all async work is done, so fill the encoder and do the end of frame set variable logic
    await this.FillEncoder(device, encoder);
    await this.SetVarsAfter();

    return true;
}

};

var LozInSpace = new class_LozInSpace;

export default LozInSpace;

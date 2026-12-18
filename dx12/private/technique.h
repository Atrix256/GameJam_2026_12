#pragma once

#include <d3d12.h>
#include <array>
#include <vector>
#include <unordered_map>
#include "DX12Utils/dxutils.h"

namespace LozInSpace
{
    using uint = unsigned int;
    using uint2 = std::array<uint, 2>;
    using uint3 = std::array<uint, 3>;
    using uint4 = std::array<uint, 4>;

    using int2 = std::array<int, 2>;
    using int3 = std::array<int, 3>;
    using int4 = std::array<int, 4>;
    using float2 = std::array<float, 2>;
    using float3 = std::array<float, 3>;
    using float4 = std::array<float, 4>;
    using float4x4 = std::array<std::array<float, 4>, 4>;

    struct ContextInternal
    {
        ID3D12QueryHeap* m_TimestampQueryHeap = nullptr;
        ID3D12Resource* m_TimestampReadbackBuffer = nullptr;

        static ID3D12CommandSignature* s_commandSignatureDispatch;

        struct Struct_GameState
        {
            uint2 TileXY = {7, 0};  // The tile coordinates the player is in
            uint HasLaser = 0;
            uint RNGSeed = 0;
            float2 PosXY = {0.f, 0.f};  // The player location as an offset within the map tile.
            float2 Velocity = {0.f, 0.f};
            float Rotation = 0.f;
            float Time = 0.f;
            float ShotTimer = 0.f;  // How long since the player last shot
            uint HP = 0;
            float InvulnTimer = 0.f;
            uint ShowingDialog = 0;  // 0 is none. 1 is intro. 2 is win.
            float2 Pad1 = {0.f, 0.f};
        };

        struct Struct_Bullet
        {
            float2 Pos = {0.f, 0.f};  // The location in the room the bullet is, in tiles
            float2 Velocity = {0.f, 0.f};
            float Lifetime = 0.f;  // How much longer it can live, in seconds
            uint State = 0;  // 0 inactive, 1 player owned, 2 enemy owned
            float2 Pad1 = {0.f, 0.f};
        };

        struct Struct_Enemy
        {
            uint Type = 0;  // 0 means none
            float2 Pos = {0.f, 0.f};  // In tiles
            uint State = 0;
            float StateTimer = 0.f;
            uint RNGSeed = 0;
            float Rotation = 0.f;
            uint HP = 0;
            uint MaxHP = 0;
            float3 Pad1 = {0.f, 0.f, 0.f};
        };

        struct Struct__Render_0CB
        {
            float BulletBounce = 1.f;  // Bounce off obstacles velocity percentage
            float BulletRadiusCollision = 0.0500000007f;  // In Tiles
            float BulletRadiusRender = 0.200000003f;  // In Tiles
            float EnemyRadiusCollision = 0.300000012f;  // In Tiles
            float EnemyRadiusRender = 0.5f;  // In Tiles
            uint MaxBullets = 32;  // For both players and enemies
            uint MaxEnemies = 32;  // Maximum number of enemies that can exist
            float PlayerAccel = 10.f;  // Acceleration, in tiles
            float PlayerBounce = 0.5f;  // Bounce off obstacles velocity percentage
            float PlayerDecel = 0.899999976f;  // A friction percentage
            float PlayerInvulnTimer = 1.f;  // In seconds
            uint PlayerMaxHP = 6;
            float PlayerMaxSpeed = 7.f;  // In tiles per second
            float PlayerRadiusCollision = 0.200000003f;  // In tiles
            float PlayerRadiusRender = 0.5f;  // In tiles
            float PlayerShootDelay = 0.300000012f;  // The time between the player being able to shoot, in seconds, when the mouse button is held down. Else it's as fast as the player can click
            float PlayerShotLifetime = 2.f;  // In seconds, how long a player shot bullet lives
            float PlayerShotSpeed = 15.f;  // In tiles per second
            uint2 RenderSize = {1280, 880};  // 16x11 screen of 64x64 tiles
            float UFORotationSpeed = 1.f;  // Radians per second.
            float UFOShootRate = 1.f;  // How many times a second
            float UFOShotLifetime = 2.f;  // In seconds, how long a ufo shot bullet lives
            float UFOShotSpeed = 5.f;  // In tiles per second
            float UFOSpeed = 5.f;  // In tiles per second
            float3 _padding0 = {0.f, 0.f, 0.f};  // Padding
        };

        struct Struct__Simulate_0CB
        {
            float BulletBounce = 1.f;  // Bounce off obstacles velocity percentage
            float BulletRadiusCollision = 0.0500000007f;  // In Tiles
            float BulletRadiusRender = 0.200000003f;  // In Tiles
            float EnemyRadiusCollision = 0.300000012f;  // In Tiles
            float EnemyRadiusRender = 0.5f;  // In Tiles
            uint FrameIndex = 0;
            uint MaxBullets = 32;  // For both players and enemies
            uint MaxEnemies = 32;  // Maximum number of enemies that can exist
            float4 MouseState = {0.f, 0.f, 0.f, 0.f};
            float PlayerAccel = 10.f;  // Acceleration, in tiles
            float PlayerBounce = 0.5f;  // Bounce off obstacles velocity percentage
            float PlayerDecel = 0.899999976f;  // A friction percentage
            float PlayerInvulnTimer = 1.f;  // In seconds
            uint PlayerMaxHP = 6;
            float PlayerMaxSpeed = 7.f;  // In tiles per second
            float PlayerRadiusCollision = 0.200000003f;  // In tiles
            float PlayerRadiusRender = 0.5f;  // In tiles
            float PlayerShootDelay = 0.300000012f;  // The time between the player being able to shoot, in seconds, when the mouse button is held down. Else it's as fast as the player can click
            float PlayerShotLifetime = 2.f;  // In seconds, how long a player shot bullet lives
            float PlayerShotSpeed = 15.f;  // In tiles per second
            float _padding0 = 0.f;  // Padding
            uint2 RenderSize = {1280, 880};  // 16x11 screen of 64x64 tiles
            float UFORotationSpeed = 1.f;  // Radians per second.
            float UFOShootRate = 1.f;  // How many times a second
            float UFOShotLifetime = 2.f;  // In seconds, how long a ufo shot bullet lives
            float UFOShotSpeed = 5.f;  // In tiles per second
            float UFOSpeed = 5.f;  // In tiles per second
            unsigned int UnstickDown = false;
            unsigned int UnstickLeft = false;
            unsigned int UnstickRight = false;
            unsigned int UnstickUp = false;
            float iTimeDelta = 0.f;
        };

        // Variables
        uint variable_FrameIndex = 0;

        ID3D12Resource* buffer_GameState = nullptr;
        DXGI_FORMAT buffer_GameState_format = DXGI_FORMAT_UNKNOWN; // For typed buffers, the type of the buffer
        unsigned int buffer_GameState_stride = 0; // For structured buffers, the size of the structure
        unsigned int buffer_GameState_count = 0; // How many items there are
        const D3D12_RESOURCE_STATES c_buffer_GameState_endingState = D3D12_RESOURCE_STATE_NON_PIXEL_SHADER_RESOURCE;

        static const D3D12_RESOURCE_FLAGS c_buffer_GameState_flags =  D3D12_RESOURCE_FLAG_ALLOW_UNORDERED_ACCESS; // Flags the buffer needs to have been created with

        ID3D12Resource* buffer_Bullets = nullptr;
        DXGI_FORMAT buffer_Bullets_format = DXGI_FORMAT_UNKNOWN; // For typed buffers, the type of the buffer
        unsigned int buffer_Bullets_stride = 0; // For structured buffers, the size of the structure
        unsigned int buffer_Bullets_count = 0; // How many items there are
        const D3D12_RESOURCE_STATES c_buffer_Bullets_endingState = D3D12_RESOURCE_STATE_NON_PIXEL_SHADER_RESOURCE;

        static const D3D12_RESOURCE_FLAGS c_buffer_Bullets_flags =  D3D12_RESOURCE_FLAG_ALLOW_UNORDERED_ACCESS; // Flags the buffer needs to have been created with

        ID3D12Resource* buffer_Enemies = nullptr;
        DXGI_FORMAT buffer_Enemies_format = DXGI_FORMAT_UNKNOWN; // For typed buffers, the type of the buffer
        unsigned int buffer_Enemies_stride = 0; // For structured buffers, the size of the structure
        unsigned int buffer_Enemies_count = 0; // How many items there are
        const D3D12_RESOURCE_STATES c_buffer_Enemies_endingState = D3D12_RESOURCE_STATE_NON_PIXEL_SHADER_RESOURCE;

        static const D3D12_RESOURCE_FLAGS c_buffer_Enemies_flags =  D3D12_RESOURCE_FLAG_ALLOW_UNORDERED_ACCESS; // Flags the buffer needs to have been created with

        // Loaded from: art\kenney_skyboxes-space\skyboxes\skybox-space-nebula.png
        ID3D12Resource* texture__loadedTexture_0 = nullptr;
        unsigned int texture__loadedTexture_0_size[3] = { 0, 0, 0 };
        unsigned int texture__loadedTexture_0_numMips = 0;
        DXGI_FORMAT texture__loadedTexture_0_format = DXGI_FORMAT_UNKNOWN;
        static const D3D12_RESOURCE_FLAGS texture__loadedTexture_0_flags =  D3D12_RESOURCE_FLAG_NONE;
        const D3D12_RESOURCE_STATES c_texture__loadedTexture_0_endingState = D3D12_RESOURCE_STATE_NON_PIXEL_SHADER_RESOURCE;

        // Loaded from: art\kenney_platformer-art-requests\tiles\%i.png
        ID3D12Resource* texture__loadedTexture_1 = nullptr;
        unsigned int texture__loadedTexture_1_size[3] = { 0, 0, 0 };
        unsigned int texture__loadedTexture_1_numMips = 0;
        DXGI_FORMAT texture__loadedTexture_1_format = DXGI_FORMAT_UNKNOWN;
        static const D3D12_RESOURCE_FLAGS texture__loadedTexture_1_flags =  D3D12_RESOURCE_FLAG_NONE;
        const D3D12_RESOURCE_STATES c_texture__loadedTexture_1_endingState = D3D12_RESOURCE_STATE_NON_PIXEL_SHADER_RESOURCE;

        // Loaded from: art\kenney_space-shooter-remastered\png\playership1_green.png
        ID3D12Resource* texture__loadedTexture_2 = nullptr;
        unsigned int texture__loadedTexture_2_size[3] = { 0, 0, 0 };
        unsigned int texture__loadedTexture_2_numMips = 0;
        DXGI_FORMAT texture__loadedTexture_2_format = DXGI_FORMAT_UNKNOWN;
        static const D3D12_RESOURCE_FLAGS texture__loadedTexture_2_flags =  D3D12_RESOURCE_FLAG_NONE;
        const D3D12_RESOURCE_STATES c_texture__loadedTexture_2_endingState = D3D12_RESOURCE_STATE_NON_PIXEL_SHADER_RESOURCE;

        // Loaded from: art\intro.png
        ID3D12Resource* texture__loadedTexture_3 = nullptr;
        unsigned int texture__loadedTexture_3_size[3] = { 0, 0, 0 };
        unsigned int texture__loadedTexture_3_numMips = 0;
        DXGI_FORMAT texture__loadedTexture_3_format = DXGI_FORMAT_UNKNOWN;
        static const D3D12_RESOURCE_FLAGS texture__loadedTexture_3_flags =  D3D12_RESOURCE_FLAG_NONE;
        const D3D12_RESOURCE_STATES c_texture__loadedTexture_3_endingState = D3D12_RESOURCE_STATE_NON_PIXEL_SHADER_RESOURCE;

        // Loaded from: art\outro.png
        ID3D12Resource* texture__loadedTexture_4 = nullptr;
        unsigned int texture__loadedTexture_4_size[3] = { 0, 0, 0 };
        unsigned int texture__loadedTexture_4_numMips = 0;
        DXGI_FORMAT texture__loadedTexture_4_format = DXGI_FORMAT_UNKNOWN;
        static const D3D12_RESOURCE_FLAGS texture__loadedTexture_4_flags =  D3D12_RESOURCE_FLAG_NONE;
        const D3D12_RESOURCE_STATES c_texture__loadedTexture_4_endingState = D3D12_RESOURCE_STATE_NON_PIXEL_SHADER_RESOURCE;

        // Loaded from: art\kenney_space-shooter-remastered\png\ufored.png
        ID3D12Resource* texture__loadedTexture_5 = nullptr;
        unsigned int texture__loadedTexture_5_size[3] = { 0, 0, 0 };
        unsigned int texture__loadedTexture_5_numMips = 0;
        DXGI_FORMAT texture__loadedTexture_5_format = DXGI_FORMAT_UNKNOWN;
        static const D3D12_RESOURCE_FLAGS texture__loadedTexture_5_flags =  D3D12_RESOURCE_FLAG_NONE;
        const D3D12_RESOURCE_STATES c_texture__loadedTexture_5_endingState = D3D12_RESOURCE_STATE_NON_PIXEL_SHADER_RESOURCE;

        // Loaded from: map.png
        ID3D12Resource* texture__loadedTexture_6 = nullptr;
        unsigned int texture__loadedTexture_6_size[3] = { 0, 0, 0 };
        unsigned int texture__loadedTexture_6_numMips = 0;
        DXGI_FORMAT texture__loadedTexture_6_format = DXGI_FORMAT_UNKNOWN;
        static const D3D12_RESOURCE_FLAGS texture__loadedTexture_6_flags =  D3D12_RESOURCE_FLAG_NONE;
        const D3D12_RESOURCE_STATES c_texture__loadedTexture_6_endingState = D3D12_RESOURCE_STATE_NON_PIXEL_SHADER_RESOURCE;

        Struct__Render_0CB constantBuffer__Render_0CB_cpu;
        ID3D12Resource* constantBuffer__Render_0CB = nullptr;

        Struct__Simulate_0CB constantBuffer__Simulate_0CB_cpu;
        ID3D12Resource* constantBuffer__Simulate_0CB = nullptr;

        static ID3D12PipelineState* computeShader_Simulate_pso;
        static ID3D12RootSignature* computeShader_Simulate_rootSig;

        static ID3D12PipelineState* computeShader_Render_pso;
        static ID3D12RootSignature* computeShader_Render_rootSig;

        std::unordered_map<DX12Utils::SubResourceHeapAllocationInfo, int, DX12Utils::SubResourceHeapAllocationInfo> m_RTVCache;
        std::unordered_map<DX12Utils::SubResourceHeapAllocationInfo, int, DX12Utils::SubResourceHeapAllocationInfo> m_DSVCache;

        // Freed on destruction of the context
        std::vector<ID3D12Resource*> m_managedResources;
    };
};

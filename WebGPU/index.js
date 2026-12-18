import { create, globals } from 'webgpu';
import * as Shared from './Shared.js';

Object.assign(globalThis, globals);

// Import the technique
import LozInSpace from "./LozInSpace_Module.js"

// Initialize WebGPU
const navigator = { gpu: create(["enable-dawn-features=use_dxc"]) };

const adapter = await navigator.gpu?.requestAdapter();
const device = await adapter?.requestDevice({
    requiredLimits: {  },
    requiredFeatures: [ 'float32-filterable' ],
});
device.pushErrorScope("validation");

let numExecutions = 1;

/* TODO:
provide imported resources or variable values to the technique:
                Host Variables:
                    LozInSpace.variable_iTimeDelta = 0.; // (Float)
                    LozInSpace.variable_MouseState = 0., 0., 0., 0.; // (Float4)
                User Variables (These show in the UI):
                    LozInSpace.variable_RenderSize = 1280, 880; // (Uint2) 16x11 screen of 64x64 tiles
                    LozInSpace.variable_MaxBullets = 32; // (Uint) For both players and enemies
                    LozInSpace.variable_MaxEnemies = 32; // (Uint) Maximum number of enemies that can exist
                    LozInSpace.variable_UnstickUp = false; // (Bool)
                    LozInSpace.variable_UnstickDown = false; // (Bool)
                    LozInSpace.variable_UnstickLeft = false; // (Bool)
                    LozInSpace.variable_UnstickRight = false; // (Bool)
                    LozInSpace.variable_PlayerAccel = 10.; // (Float) Acceleration, in tiles
                    LozInSpace.variable_PlayerDecel = 0.899999976; // (Float) A friction percentage
                    LozInSpace.variable_PlayerMaxSpeed = 7.; // (Float) In tiles per second
                    LozInSpace.variable_PlayerRadiusRender = 0.5; // (Float) In tiles
                    LozInSpace.variable_PlayerRadiusCollision = 0.200000003; // (Float) In tiles
                    LozInSpace.variable_PlayerBounce = 0.5; // (Float) Bounce off obstacles velocity percentage
                    LozInSpace.variable_PlayerShootDelay = 0.300000012; // (Float) The time between the player being able to shoot, in seconds, when the mouse button is held down. Else it's as fast as the player can click
                    LozInSpace.variable_PlayerShotLifetime = 2.; // (Float) In seconds, how long a player shot bullet lives
                    LozInSpace.variable_PlayerShotSpeed = 15.; // (Float) In tiles per second
                    LozInSpace.variable_PlayerMaxHP = 6; // (Uint)
                    LozInSpace.variable_PlayerInvulnTimer = 1.; // (Float) In seconds
                    LozInSpace.variable_BulletRadiusRender = 0.200000003; // (Float) In Tiles
                    LozInSpace.variable_BulletRadiusCollision = 0.0500000007; // (Float) In Tiles
                    LozInSpace.variable_BulletBounce = 1.; // (Float) Bounce off obstacles velocity percentage
                    LozInSpace.variable_EnemyRadiusRender = 0.5; // (Float) In Tiles
                    LozInSpace.variable_EnemyRadiusCollision = 0.300000012; // (Float) In Tiles
                    LozInSpace.variable_UFOSpeed = 5.; // (Float) In tiles per second
                    LozInSpace.variable_UFORotationSpeed = 1.; // (Float) Radians per second.
                    LozInSpace.variable_UFOShootRate = 1.; // (Float) How many times a second
                    LozInSpace.variable_UFOShotLifetime = 2.; // (Float) In seconds, how long a ufo shot bullet lives
                    LozInSpace.variable_UFOShotSpeed = 5.; // (Float) In tiles per second

                An example of how to load a texture:
                    const loadedTexture = await Shared.CreateTextureWithPNG(device, "cabinsmall.png", LozInSpace.texture_someTexture_usageFlags);
                    LozInSpace.texture_someTexture = loadedTexture.texture;
                    LozInSpace.texture_someTexture_size = loadedTexture.size;
                    LozInSpace.texture_someTexture_format = loadedTexture.format;

                See _GeneratedCode\UnitTests\WebGPU\UnitTestLogic.js for more examples of loading files of various kinds.
*/

for (let frameIndex = 0; frameIndex < numExecutions; ++frameIndex)
{
    // Run the technique
    const encoder = device.createCommandEncoder();
    if (!await LozInSpace.Execute(device, encoder, true))
        Shared.LogError("Could not execute LozInSpace");

    // Submit the command encoder
    device.queue.submit([encoder.finish()]);

    // Wait for all work to be done
    await device.queue.onSubmittedWorkDone();
}

// Validation errors are test failures
await device.popErrorScope().then((error) => {
    if (error)
        Shared.LogError(`An error occurred during execution: ${error.message}`);
});

// Exit with success
process.exit(0)

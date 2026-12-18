#pragma once

#include "technique.h"

namespace LozInSpace
{
    inline void ShowToolTip(const char* tooltip)
    {
        if (!tooltip || !tooltip[0])
            return;

        ImGui::SameLine();
        ImGui::PushStyleColor(ImGuiCol_Text, IM_COL32(255, 255, 0, 255));
        ImGui::Text("[?]");
        ImGui::PopStyleColor();
        if (ImGui::IsItemHovered(ImGuiHoveredFlags_AllowWhenDisabled))
            ImGui::SetTooltip("%s", tooltip);
    }

    void MakeUI(Context* context, ID3D12CommandQueue* commandQueue)
    {
        ImGui::PushID("gigi_LozInSpace");

        {
            float width = ImGui::GetContentRegionAvail().x / 4.0f;
            ImGui::PushID("RenderSize");
            ImGui::PushItemWidth(width);
            int localVarX = (int)context->m_input.variable_RenderSize[0];
            if(ImGui::InputInt("##X", &localVarX, 0))
                context->m_input.variable_RenderSize[0] = (unsigned int)localVarX;
            ImGui::SameLine();
            int localVarY = (int)context->m_input.variable_RenderSize[1];
            if(ImGui::InputInt("##Y", &localVarY, 0))
                context->m_input.variable_RenderSize[1] = (unsigned int)localVarY;
            ImGui::SameLine();
            ImGui::Text("RenderSize");
            ImGui::PopItemWidth();
            ImGui::PopID();
            ShowToolTip("16x11 screen of 64x64 tiles");
        }
        {
            int localVar = (int)context->m_input.variable_MaxBullets;
            if(ImGui::InputInt("MaxBullets", &localVar, 0))
                context->m_input.variable_MaxBullets = (unsigned int)localVar;
            ShowToolTip("For both players and enemies");
        }
        {
            int localVar = (int)context->m_input.variable_MaxEnemies;
            if(ImGui::InputInt("MaxEnemies", &localVar, 0))
                context->m_input.variable_MaxEnemies = (unsigned int)localVar;
            ShowToolTip("Maximum number of enemies that can exist");
        }
        context->m_input.variable_UnstickUp = ImGui::Button("UnstickUp");
        context->m_input.variable_UnstickDown = ImGui::Button("UnstickDown");
        context->m_input.variable_UnstickLeft = ImGui::Button("UnstickLeft");
        context->m_input.variable_UnstickRight = ImGui::Button("UnstickRight");
        ImGui::InputFloat("PlayerAccel", &context->m_input.variable_PlayerAccel);
        ShowToolTip("Acceleration, in tiles");
        ImGui::InputFloat("PlayerDecel", &context->m_input.variable_PlayerDecel);
        ShowToolTip("A friction percentage");
        ImGui::InputFloat("PlayerMaxSpeed", &context->m_input.variable_PlayerMaxSpeed);
        ShowToolTip("In tiles per second");
        ImGui::InputFloat("PlayerRadiusRender", &context->m_input.variable_PlayerRadiusRender);
        ShowToolTip("In tiles");
        ImGui::InputFloat("PlayerRadiusCollision", &context->m_input.variable_PlayerRadiusCollision);
        ShowToolTip("In tiles");
        ImGui::InputFloat("PlayerBounce", &context->m_input.variable_PlayerBounce);
        ShowToolTip("Bounce off obstacles velocity percentage");
        ImGui::InputFloat("PlayerShootDelay", &context->m_input.variable_PlayerShootDelay);
        ShowToolTip("The time between the player being able to shoot, in seconds, when the mouse button is held down. Else it's as fast as the player can click");
        ImGui::InputFloat("PlayerShotLifetime", &context->m_input.variable_PlayerShotLifetime);
        ShowToolTip("In seconds, how long a player shot bullet lives");
        ImGui::InputFloat("PlayerShotSpeed", &context->m_input.variable_PlayerShotSpeed);
        ShowToolTip("In tiles per second");
        {
            int localVar = (int)context->m_input.variable_PlayerMaxHP;
            if(ImGui::InputInt("PlayerMaxHP", &localVar, 0))
                context->m_input.variable_PlayerMaxHP = (unsigned int)localVar;
        }
        ImGui::InputFloat("PlayerInvulnTimer", &context->m_input.variable_PlayerInvulnTimer);
        ShowToolTip("In seconds");
        ImGui::InputFloat("BulletRadiusRender", &context->m_input.variable_BulletRadiusRender);
        ShowToolTip("In Tiles");
        ImGui::InputFloat("BulletRadiusCollision", &context->m_input.variable_BulletRadiusCollision);
        ShowToolTip("In Tiles");
        ImGui::InputFloat("BulletBounce", &context->m_input.variable_BulletBounce);
        ShowToolTip("Bounce off obstacles velocity percentage");
        ImGui::InputFloat("EnemyRadiusRender", &context->m_input.variable_EnemyRadiusRender);
        ShowToolTip("In Tiles");
        ImGui::InputFloat("EnemyRadiusCollision", &context->m_input.variable_EnemyRadiusCollision);
        ShowToolTip("In Tiles");
        ImGui::InputFloat("UFOSpeed", &context->m_input.variable_UFOSpeed);
        ShowToolTip("In tiles per second");
        ImGui::InputFloat("UFORotationSpeed", &context->m_input.variable_UFORotationSpeed);
        ShowToolTip("Radians per second.");
        ImGui::InputFloat("UFOShootRate", &context->m_input.variable_UFOShootRate);
        ShowToolTip("How many times a second");
        ImGui::InputFloat("UFOShotLifetime", &context->m_input.variable_UFOShotLifetime);
        ShowToolTip("In seconds, how long a ufo shot bullet lives");
        ImGui::InputFloat("UFOShotSpeed", &context->m_input.variable_UFOShotSpeed);
        ShowToolTip("In tiles per second");

        ImGui::Checkbox("Profile", &context->m_profile);
        if (context->m_profile)
        {
            int numEntries = 0;
            const ProfileEntry* entries = context->ReadbackProfileData(commandQueue, numEntries);
            if (ImGui::BeginTable("profiling", 3, ImGuiTableFlags_Borders | ImGuiTableFlags_RowBg))
            {
                ImGui::TableSetupColumn("Label");
                ImGui::TableSetupColumn("CPU ms");
                ImGui::TableSetupColumn("GPU ms");
                ImGui::TableHeadersRow();
                float totalCpu = 0.0f;
                float totalGpu = 0.0f;
                for (int entryIndex = 0; entryIndex < numEntries; ++entryIndex)
                {
                    ImGui::TableNextRow();
                    ImGui::TableNextColumn();
                    ImGui::TextUnformatted(entries[entryIndex].m_label);
                    ImGui::TableNextColumn();
                    ImGui::Text("%0.3f", entries[entryIndex].m_cpu * 1000.0f);
                    ImGui::TableNextColumn();
                    ImGui::Text("%0.3f", entries[entryIndex].m_gpu * 1000.0f);
                    totalCpu += entries[entryIndex].m_cpu;
                    totalGpu += entries[entryIndex].m_gpu;
                }
                ImGui::EndTable();
            }
        }

        ImGui::PopID();
    }
};

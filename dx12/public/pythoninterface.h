#pragma once

#include "technique.h"

namespace LozInSpace
{
    inline PyObject* Set_RenderSize(PyObject* self, PyObject* args)
    {
        int contextIndex;
        uint2 value;

        if (!PyArg_ParseTuple(args, "iII:Set_RenderSize", &contextIndex, &value[0], &value[1]))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_RenderSize = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_MaxBullets(PyObject* self, PyObject* args)
    {
        int contextIndex;
        uint value;

        if (!PyArg_ParseTuple(args, "iI:Set_MaxBullets", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_MaxBullets = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_MaxEnemies(PyObject* self, PyObject* args)
    {
        int contextIndex;
        uint value;

        if (!PyArg_ParseTuple(args, "iI:Set_MaxEnemies", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_MaxEnemies = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_UnstickUp(PyObject* self, PyObject* args)
    {
        int contextIndex;
        bool value;

        if (!PyArg_ParseTuple(args, "ib:Set_UnstickUp", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_UnstickUp = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_UnstickDown(PyObject* self, PyObject* args)
    {
        int contextIndex;
        bool value;

        if (!PyArg_ParseTuple(args, "ib:Set_UnstickDown", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_UnstickDown = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_UnstickLeft(PyObject* self, PyObject* args)
    {
        int contextIndex;
        bool value;

        if (!PyArg_ParseTuple(args, "ib:Set_UnstickLeft", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_UnstickLeft = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_UnstickRight(PyObject* self, PyObject* args)
    {
        int contextIndex;
        bool value;

        if (!PyArg_ParseTuple(args, "ib:Set_UnstickRight", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_UnstickRight = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_PlayerAccel(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_PlayerAccel", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_PlayerAccel = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_PlayerDecel(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_PlayerDecel", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_PlayerDecel = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_PlayerMaxSpeed(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_PlayerMaxSpeed", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_PlayerMaxSpeed = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_PlayerRadiusRender(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_PlayerRadiusRender", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_PlayerRadiusRender = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_PlayerRadiusCollision(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_PlayerRadiusCollision", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_PlayerRadiusCollision = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_PlayerBounce(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_PlayerBounce", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_PlayerBounce = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_PlayerShootDelay(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_PlayerShootDelay", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_PlayerShootDelay = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_PlayerShotLifetime(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_PlayerShotLifetime", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_PlayerShotLifetime = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_PlayerShotSpeed(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_PlayerShotSpeed", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_PlayerShotSpeed = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_PlayerMaxHP(PyObject* self, PyObject* args)
    {
        int contextIndex;
        uint value;

        if (!PyArg_ParseTuple(args, "iI:Set_PlayerMaxHP", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_PlayerMaxHP = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_PlayerInvulnTimer(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_PlayerInvulnTimer", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_PlayerInvulnTimer = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_BulletRadiusRender(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_BulletRadiusRender", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_BulletRadiusRender = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_BulletRadiusCollision(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_BulletRadiusCollision", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_BulletRadiusCollision = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_BulletBounce(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_BulletBounce", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_BulletBounce = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_EnemyRadiusRender(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_EnemyRadiusRender", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_EnemyRadiusRender = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_EnemyRadiusCollision(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_EnemyRadiusCollision", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_EnemyRadiusCollision = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_UFOSpeed(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_UFOSpeed", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_UFOSpeed = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_UFORotationSpeed(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_UFORotationSpeed", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_UFORotationSpeed = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_UFOShootRate(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_UFOShootRate", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_UFOShootRate = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_UFOShotLifetime(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_UFOShotLifetime", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_UFOShotLifetime = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    inline PyObject* Set_UFOShotSpeed(PyObject* self, PyObject* args)
    {
        int contextIndex;
        float value;

        if (!PyArg_ParseTuple(args, "if:Set_UFOShotSpeed", &contextIndex, &value))
            return PyErr_Format(PyExc_TypeError, "type error");

        Context* context = Context::GetContext(contextIndex);
        if (!context)
            return PyErr_Format(PyExc_IndexError, __FUNCTION__, "() : index % i is out of range(count = % i)", contextIndex, Context::GetContextCount());

        context->m_input.variable_UFOShotSpeed = value;

        Py_INCREF(Py_None);
        return Py_None;
    }

    static PyMethodDef pythonModuleMethods[] = {
        {"Set_RenderSize", Set_RenderSize, METH_VARARGS, "16x11 screen of 64x64 tiles"},
        {"Set_MaxBullets", Set_MaxBullets, METH_VARARGS, "For both players and enemies"},
        {"Set_MaxEnemies", Set_MaxEnemies, METH_VARARGS, "Maximum number of enemies that can exist"},
        {"Set_UnstickUp", Set_UnstickUp, METH_VARARGS, ""},
        {"Set_UnstickDown", Set_UnstickDown, METH_VARARGS, ""},
        {"Set_UnstickLeft", Set_UnstickLeft, METH_VARARGS, ""},
        {"Set_UnstickRight", Set_UnstickRight, METH_VARARGS, ""},
        {"Set_PlayerAccel", Set_PlayerAccel, METH_VARARGS, "Acceleration, in tiles"},
        {"Set_PlayerDecel", Set_PlayerDecel, METH_VARARGS, "A friction percentage"},
        {"Set_PlayerMaxSpeed", Set_PlayerMaxSpeed, METH_VARARGS, "In tiles per second"},
        {"Set_PlayerRadiusRender", Set_PlayerRadiusRender, METH_VARARGS, "In tiles"},
        {"Set_PlayerRadiusCollision", Set_PlayerRadiusCollision, METH_VARARGS, "In tiles"},
        {"Set_PlayerBounce", Set_PlayerBounce, METH_VARARGS, "Bounce off obstacles velocity percentage"},
        {"Set_PlayerShootDelay", Set_PlayerShootDelay, METH_VARARGS, "The time between the player being able to shoot, in seconds, when the mouse button is held down. Else it's as fast as the player can click"},
        {"Set_PlayerShotLifetime", Set_PlayerShotLifetime, METH_VARARGS, "In seconds, how long a player shot bullet lives"},
        {"Set_PlayerShotSpeed", Set_PlayerShotSpeed, METH_VARARGS, "In tiles per second"},
        {"Set_PlayerMaxHP", Set_PlayerMaxHP, METH_VARARGS, ""},
        {"Set_PlayerInvulnTimer", Set_PlayerInvulnTimer, METH_VARARGS, "In seconds"},
        {"Set_BulletRadiusRender", Set_BulletRadiusRender, METH_VARARGS, "In Tiles"},
        {"Set_BulletRadiusCollision", Set_BulletRadiusCollision, METH_VARARGS, "In Tiles"},
        {"Set_BulletBounce", Set_BulletBounce, METH_VARARGS, "Bounce off obstacles velocity percentage"},
        {"Set_EnemyRadiusRender", Set_EnemyRadiusRender, METH_VARARGS, "In Tiles"},
        {"Set_EnemyRadiusCollision", Set_EnemyRadiusCollision, METH_VARARGS, "In Tiles"},
        {"Set_UFOSpeed", Set_UFOSpeed, METH_VARARGS, "In tiles per second"},
        {"Set_UFORotationSpeed", Set_UFORotationSpeed, METH_VARARGS, "Radians per second."},
        {"Set_UFOShootRate", Set_UFOShootRate, METH_VARARGS, "How many times a second"},
        {"Set_UFOShotLifetime", Set_UFOShotLifetime, METH_VARARGS, "In seconds, how long a ufo shot bullet lives"},
        {"Set_UFOShotSpeed", Set_UFOShotSpeed, METH_VARARGS, "In tiles per second"},
        {nullptr, nullptr, 0, nullptr}
    };

    static PyModuleDef pythonModule = {
        PyModuleDef_HEAD_INIT, "LozInSpace", NULL, -1, pythonModuleMethods,
        NULL, NULL, NULL, NULL
    };

    PyObject* CreateModule()
    {
        PyObject* module = PyModule_Create(&pythonModule);
        return module;
    }
};

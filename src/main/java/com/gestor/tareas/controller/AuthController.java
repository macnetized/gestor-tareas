package com.gestor.tareas.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    // Usuario y token fijos: autenticación simulada para la práctica
    public static final String USUARIO = "admin";
    public static final String CLAVE = "admin123";
    public static final String TOKEN = "token-simulado-gestor-tareas";

    public record LoginRequest(String usuario, String clave) {
    }

    public record LoginResponse(String token) {
    }

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest peticion) {
        if (USUARIO.equals(peticion.usuario()) && CLAVE.equals(peticion.clave())) {
            return new LoginResponse(TOKEN);
        }
        throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Credenciales incorrectas");
    }
}
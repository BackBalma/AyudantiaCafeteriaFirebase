import { useFirebaseUser } from "@/hook/useFirebaseUsuario";
import { Usuario } from "@/interfaces/Usuario";
import { router } from "expo-router";
import { useState } from "react";
import { Button, TextInput, View } from "react-native";
export default function Index() {
    const [email, setEmail] = useState("");
    const [nombre, setNombre] = useState("");
    const [contra, setContra] = useState("");
    const {
        createUsuario
    } = useFirebaseUser();
    const crearUsuario = async () => {
        const usuario: Usuario = {
            email: email,
            nombre: nombre,
            contrasena: contra
        };
        createUsuario(usuario);
    }
    return (
        <View>
            <TextInput
                placeholder="Ingresa tu email"
                value={email}
                onChangeText={setEmail} />
            <TextInput
                placeholder="Ingresa tu nombre"
                value={nombre}
                onChangeText={setNombre} />
            <TextInput
                placeholder="Ingresa tu contraseña"
                value={contra}
                onChangeText={setContra} 
                secureTextEntry={true}
                autoCapitalize="none"
                autoCorrect={false}/>
            <Button
                title="Crear usuario"
                onPress={() => { crearUsuario() }} />
            <Button
                title="Login"
                onPress={() => { router.push("/") }} />
        </View>
    );
}

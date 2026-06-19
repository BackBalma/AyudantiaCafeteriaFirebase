import { useFirebaseUser } from "@/hook/useFirebaseUsuario";
import { Usuario } from "@/interfaces/Usuario";
import { router } from "expo-router";
import { useState } from "react";
import { Button, TextInput, View } from "react-native";
export default function Index() {
  const [email, setEmail] = useState("");
  const [contra, setContra] = useState("");
  const {
    loginUsuario
  } = useFirebaseUser();
  const inicioSesion = async () => {
    const usuario: Usuario = {
      email: email,
      contrasena: contra
    };
    const isInicioSesion = await loginUsuario(usuario)
    if (isInicioSesion) {
      router.push("/loginExitoso")
    }
    else {
      console.log("Hay un error")
    }
  }
  return (
    <View>
      <TextInput
        placeholder="Ingresa tu email"
        value={email}
        onChangeText={setEmail} />

      <TextInput
        placeholder="Ingresa tu contraseña"
        value={contra}
        onChangeText={setContra}
        secureTextEntry={true}
        autoCapitalize="none"
        autoCorrect={false} />
      <Button
        title="Login"
        onPress={() => { inicioSesion() }} />
      <Button
        title="Crear cuenta"
        onPress={() => { router.push("/formRegistro") }} />

    </View>
  );
}

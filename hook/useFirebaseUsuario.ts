import { auth, db } from '@/config/firebaseConfig';
import { Usuario } from '@/interfaces/Usuario';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { collection, doc, setDoc } from 'firebase/firestore';
export function useFirebaseUser(){
    const coleccion= collection(db,"usuarios");
    const createUsuario= async(usuario:Usuario)=>{
        try 
        {
            const credencial= await createUserWithEmailAndPassword(
                auth,
                usuario.email,
                usuario.contrasena
            );
            const uid = credencial.user.uid
            const docRef=await setDoc(doc(db,"usuarios",uid),
            {
                usuario
            });
            console.log("Creamos el usuariooooooo :D")
        } 
        catch (error) 
        {
            console.log(error)
        }
    }
    const loginUsuario = async(usuario:Usuario) : Promise<boolean>=>{
        try 
        {
            await signInWithEmailAndPassword(
                auth,
                usuario.email,
                usuario.contrasena
            );
            console.log("Perfectamente logeado")
            return true;
        } 
        catch (error) 
        {
            console.log(error)
            return false;
        }
    }
    return {
        createUsuario,
        loginUsuario
    }
}
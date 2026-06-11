import { db } from "@/config/firebaseConfig";
import { Producto } from "@/interfaces/Producto";
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, updateDoc } from "firebase/firestore";
export function useFirebase() {
    const coleccion = collection(db, "productos");
    const createProducto = async (producto: Producto): Promise<boolean | null> => {
        try {
            const docRef = await addDoc(coleccion, {
                producto
            });
            console.log("Se creoooooo :DDDDDD")
            return true;
        }
        catch (error) {
            console.log(error)
            return false;
        }
    };
    const getAllProductos = async () => {
        const querySnapshot = await getDocs(
            coleccion
        );
        const productos = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as Producto[];
        return productos;
    }
    const getProductoById = async (id: string): Promise<Producto | null> => {
        try {
            const referenciaID = doc(db, "productos", id);
            const docSnap = await getDoc(referenciaID);
            return {
                id: docSnap.id,
                ...docSnap.data()
            } as Producto
        }
        catch (error) {
            return null;
        }
    }
    const updateProductoById = async (id: string, producto: Producto): Promise<boolean> => {
        try {
            const referenciaID = doc(db, "productos", id);
            const update = await updateDoc(referenciaID, {
                nombre: producto.nombre,
                descripcion: producto.descripcion,
                precio: producto.precio
            })
            console.log("Se actualizoooooooooooo")
            return true;
        }
        catch (error) {
            console.log(error)
            return false;
        }
    }
    const deleteProductoById = async (id: string): Promise<boolean> => {
        try {
            const delDoc = await deleteDoc(doc(db, "productos", id))
            return true;
        } catch (error) {
            return false;
        }
    }

    return { //CRUD
        createProducto,
        getAllProductos,
        getProductoById,
        updateProductoById,
        deleteProductoById
    }
}

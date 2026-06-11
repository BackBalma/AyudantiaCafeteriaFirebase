import { useFirebase } from "@/hook/useFirebaseProducto";
import { Producto } from "@/interfaces/Producto";
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";
export default function Index() {
  const [id, setId] = useState("")
  const [nombre, setNombre] = useState("")
  const [descripcion, setDescripcion] = useState("")
  const [precio, setPrecio] = useState("")//gfndjkgnjkfdgjnkdfkjng
  const {
    createProducto,
    getAllProductos,
    getProductoById,
    updateProductoById,
    deleteProductoById
  } = useFirebase();
  const crearProducto = async () => {
    const producto: Producto = {
      nombre: nombre,
      descripcion: descripcion,
      precio: parseInt(precio)
    };
    createProducto(producto);
  }
  const obtenerProductos = async () => {
    const resultados = await getAllProductos();
    console.log(resultados)
  };
  const obtenerProducto = async () => {
    const producto = await getProductoById(id)
    console.log(producto)
  }
  const eliminarProducto = async () => {
    const isEliminado = await deleteProductoById(id);
    if (isEliminado) {
      console.log("Se elimino")
    }
    else {
      console.log("No se elimino")
    }
  }
  const actualizarProducto = async () => {
    const producto: Producto = {
      nombre: nombre,
      descripcion: descripcion,
      precio: parseInt(precio)
    };
    const isActualizado = await updateProductoById(id, producto)
    if (isActualizado) {
      console.log("Se actualizo")
    }
    else {
      console.log("No se actualizo")
    }
  }
  return (
    <View>
      <Text>Nombre producto:</Text>
      <TextInput
        placeholder="Ingrese el nombre del producto"
        value={nombre}
        onChangeText={setNombre}
      />
      <Text>Descripción producto:</Text>
      <TextInput
        placeholder="Ingrese la descripción del producto"
        value={descripcion}
        onChangeText={setDescripcion}
      />
      <Text>Precio producto:</Text>
      <TextInput
        placeholder="Ingrese el precio del producto"
        value={precio}
        onChangeText={setPrecio}
      />
      <Button
        title="Crear Producto"
        onPress={() => { crearProducto() }}
      />
      <Button
        title="Leer datos"
        onPress={() => { obtenerProductos() }}
      />
      <Text>ID producto:</Text>
      <TextInput
        placeholder="Ingrese el id del producto a buscar"
        value={id}
        onChangeText={setId}
      />
      <Button
        title="Obtener producto"
        onPress={() => { obtenerProducto() }}
      />
      <Button
        title="Eliminar producto"
        onPress={() => { eliminarProducto() }}
      />
      <Button
        title="Actualizar producto"
        onPress={() => { actualizarProducto() }}
      />
    </View>
  );
}

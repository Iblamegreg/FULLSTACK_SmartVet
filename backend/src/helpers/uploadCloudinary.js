import { v2 as cloudinary } from 'cloudinary'
import fs from "fs"

const subirImagenCloudiary = async (filePath, folder = "Pacientes") => {
    try {
        const { secure_url, public_id } = await cloudinary.uploader.upload(filePath, { folder })
        // await fs.unlink(filePath)
        return { secure_url, public_id }

    } catch (error) {
        console.error("Error al subir la imagen a Cloudinary:", error)
        throw new Error(`No se pudo subir la imagen: ${error.message}`)
    }
}

export default subirImagenCloudiary
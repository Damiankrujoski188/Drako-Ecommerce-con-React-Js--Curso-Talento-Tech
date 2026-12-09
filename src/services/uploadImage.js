const IMGBB_API_KEY = "118897d7e6030164290f52aa353f3e15";
const ENDPOINT = "https://api.imgbb.com/1/upload";

export const uploadImage = async(file) => {
    const formData = new FormData();
    formData.append("image", file);


    try {
        const response = await fetch(`${ENDPOINT}?key=${IMGBB_API_KEY}`, {
            method: 'POST',
            body: formData,
        });

        const data = await response.json();

        if(!data.success){
            throw new Error('Error al subir la imagen');
        }
        
        return data.data.url;
    }catch(error){
        console.log("ImgBB error: ", error);
        throw error;
    }
};
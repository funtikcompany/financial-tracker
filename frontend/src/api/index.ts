import axios from '@/axios/index'

const sendRequest = async (method = 'GET', url: string, data: any) => {
    try {
        const response = await axios({
            method,
            url,
            data,
        });
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}
export default sendRequest;
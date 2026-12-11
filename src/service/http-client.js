import axios from "axios";

class HttpClient {
    constructor() {
        this.client = axios.create({
            baseURL: "https://picsum.photos",
            headers: {
                "Content-Type": "application/json",
            },
        });
    }
    get(url, config = {}){
        return this.client.get(url, config);
    }
    post(url, data, config = {}) {
        return this.client.post(url, data, config);
    }
    put(url, data, config = {}) {
        return this.client.put(url, data, config);
    }
    patch(url, data, config = {}) {
        return this.client.patch(url, data, config);
    }
    delete(url, config = {}) {
        return this.client.delete(url, config);
    }
}

export default new HttpClient();
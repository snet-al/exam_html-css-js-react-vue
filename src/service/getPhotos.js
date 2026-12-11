import HttpClient from "./http-client";

const getPhotos = (page = 1, limit = 4) => {
    return HttpClient.get("/v2/list", {
        params: {page, limit},
    }).then((res) => res.data).catch((error) => {
        console.log("Error", error);
        return [];
    });
};

export default getPhotos;
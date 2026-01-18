// use this functio if payload does not contain file field like image
export async function CreateRecord(collection, payload) {
    try {
        let resp = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}/${collection}`, {
            method: "POST", headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        })
        let response = await resp.json()
        return response
    } catch (error) {
       
        return []
    }
}
// use this function if payload exit file like image
export async function CreateMultipartRecord(collection, payload) {
    try {
        let resp = await fetch(`${import.meta.env.VITE_BACKEND_IMAGE_SERVER}/${collection}`, {
            method: "POST", headers: {

            },
            body: payload
        })
        let response = await resp.json()
        return response
    } catch (error) {
       
        return []
    }
}
// use this functio if payload does not contain file field like image
export async function GetRecord(collection) {
    try {
        let resp = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}/${collection}`, {
            method: "GET", headers: {
                "Content-Type": "application/json"
            }
        })
        let response = await resp.json()
       
        return response
    } catch (error) {
       
        return []
    }
}

// use this function if payload does not contain file field like image
export async function UpdateRecord(collection, payload) {
    try {
    
        let resp = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}/${collection}/${payload.id}`, {
            method: "PUT", headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        })
        let response = await resp.json()
       
        return response
    } catch (error) {
       
        return []
    }
}
// use this function if payload exit file like image
export async function UpdateMultipartRecord(collection, payload) {
    try {
        let resp = await fetch(`${import.meta.env.VITE_BACKEND_IMAGE_SERVER}/${collection}/${payload.get('id')}`, {
            method: "POST", headers: {

            },
            body: payload
        })
        let response = await resp.json()
        return response
    } catch (error) {
       
        return []
    }
}

// use this functio if payload does not contain file field like image
export async function DeleteRecord(collection, payload) {
    try {
        let resp = await fetch(`${import.meta.env.VITE_BACKEND_SERVER}/${collection}/${payload.id}`, {
            method: "DELETE", headers: {
                "Content-Type": "application/json"
            },
           
        })
        let response = await resp.json()
        return response
    } catch (error) {
       
        return []
    }
}

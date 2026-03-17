// API Configuration for Michelin Connected Fleet
const API_CONFIG = {
    customerId: '44812',
    username: 'MathieuLeBorgne_MCFDEMOFRANCE',
    password: 'bH(WQ82t:4g.',
    baseUrl: 'https://api.masternautconnect.com/connect-webservices/services/public/v1/customer'
};

// Get authorization headers
function getAuthHeaders() {
    const credentials = btoa(`${API_CONFIG.username}:${API_CONFIG.password}`);
    return {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/json'
    };
}

// Generic API fetch function
async function fetchFromAPI(endpoint) {
    const response = await fetch(`${API_CONFIG.baseUrl}/${API_CONFIG.customerId}/${endpoint}`, {
        headers: getAuthHeaders()
    });
    
    if (!response.ok) {
        throw new Error(`API Error: ${response.status} - ${response.statusText}`);
    }
    
    return response.json();
}

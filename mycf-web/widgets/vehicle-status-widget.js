// Vehicle Status Widget Component
const VehicleStatusWidget = {
    template: `
        <div class="space-y-2">
            <div v-if="loading" class="text-center text-gray-500">
                <i class="fa-solid fa-spinner fa-spin"></i>
                Loading vehicles...
            </div>
            <div v-else-if="error" class="text-center text-red-500 text-sm">
                <i class="fa-solid fa-exclamation-triangle"></i>
                {{ error }}
            </div>
            <div v-else>
                <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-600">Total Vehicles</span>
                    <span class="text-lg font-bold text-blue-600">{{ vehicleStats.total }}</span>
                </div>
                <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-600">Active</span>
                    <span class="text-lg font-bold text-green-600">{{ vehicleStats.active }}</span>
                </div>
                <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-600">Inactive</span>
                    <span class="text-lg font-bold text-gray-600">{{ vehicleStats.inactive }}</span>
                </div>
                <div class="flex justify-between items-center">
                    <span class="text-sm text-gray-600">Maintenance</span>
                    <span class="text-lg font-bold text-orange-600">{{ vehicleStats.maintenance }}</span>
                </div>
                <div class="text-xs text-gray-500 mt-2">
                    Last updated: {{ lastUpdated }}
                </div>
            </div>
        </div>
    `,
    setup() {
        const vehicles = ref([]);
        const loading = ref(true);
        const error = ref(null);
        const lastUpdated = ref('');

        const vehicleStats = computed(() => {
            const stats = {
                total: vehicles.value.length,
                active: 0,
                inactive: 0,
                maintenance: 0
            };
            
            vehicles.value.forEach(vehicle => {
                const status = (vehicle.status || '').toLowerCase();
                if (status.includes('active') || status.includes('running') || status.includes('online')) {
                    stats.active++;
                } else if (status.includes('maintenance') || status.includes('service')) {
                    stats.maintenance++;
                } else {
                    stats.inactive++;
                }
            });
            
            return stats;
        });

        const fetchVehicles = async () => {
            try {
                loading.value = true;
                error.value = null;
                
                const data = await fetchFromAPI('vehicle');
                vehicles.value = data.items || [];
                lastUpdated.value = new Date().toLocaleTimeString();
                
            } catch (err) {
                console.error('Failed to fetch vehicles:', err);
                error.value = `API Error: ${err.message}`;
                
                // Fallback demo data
                vehicles.value = [
                    { id: '1', registration: 'ABC123', name: 'Truck 1', status: 'Active', odometerValue: 15420 },
                    { id: '2', registration: 'DEF456', name: 'Truck 2', status: 'Active', odometerValue: 23150 },
                    { id: '3', registration: 'GHI789', name: 'Truck 3', status: 'Maintenance', odometerValue: 18760 },
                    { id: '4', registration: 'JKL012', name: 'Truck 4', status: 'Inactive', odometerValue: 8900 }
                ];
                lastUpdated.value = new Date().toLocaleTimeString();
            } finally {
                loading.value = false;
            }
        };

        onMounted(() => {
            fetchVehicles();
            // Refresh every 5 minutes
            const interval = setInterval(fetchVehicles, 300000);
            onUnmounted(() => clearInterval(interval));
        });

        return {
            vehicles,
            loading,
            error,
            vehicleStats,
            lastUpdated
        };
    }
};

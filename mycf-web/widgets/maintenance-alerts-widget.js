// Maintenance Alerts Widget Component
const MaintenanceAlertsWidget = {
    template: `
        <div class="space-y-2">
            <div class="flex items-center p-2 bg-red-50 rounded">
                <i class="fa-solid fa-exclamation-triangle text-red-500 mr-2"></i>
                <span class="text-sm">Oil change due - 2 vehicles</span>
            </div>
            <div class="flex items-center p-2 bg-orange-50 rounded">
                <i class="fa-solid fa-wrench text-orange-500 mr-2"></i>
                <span class="text-sm">Tire rotation - 1 vehicle</span>
            </div>
        </div>
    `
};

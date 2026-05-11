def scan_azure_vms():

    recommendations = []

    try:

        virtual_machines = compute_client.virtual_machines.list_all()

        for vm in virtual_machines:

            vm_name = vm.name
            vm_size = vm.hardware_profile.vm_size

            recommendations.append({
                "resource": vm_name,
                "cloud": "Azure",
                "type": vm_size,
                "issue": "Azure VM detected",
                "saving": 25
            })

    except Exception as e:

        print("Azure Error:", e)

    return recommendations
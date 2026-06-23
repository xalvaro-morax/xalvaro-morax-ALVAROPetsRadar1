output "app_insights_connection_string" {
  value     = azurerm_application_insights.alvaro_pets_radar_ai.connection_string
  sensitive = true
}

output "ip" {
  value = azurerm_linux_virtual_machine.alvaro_pets_radar_vm.public_ip_address
}

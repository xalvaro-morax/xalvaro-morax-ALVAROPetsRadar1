
resource "azurerm_resource_group" "alvaro_pets_radar_rg" {
  name     = "612-alvaro-pets-radar-rg-${var.ENVIRONMENT}"
  location = var.LOCATION
}

resource "azurerm_application_insights" "alvaro_pets_radar_ai" {
  name                = "612-alvaro-pets-radar-api-telemetry-${var.ENVIRONMENT}"
  location            = var.LOCATION
  resource_group_name = azurerm_resource_group.alvaro_pets_radar_rg.name
  application_type    = "web"
}

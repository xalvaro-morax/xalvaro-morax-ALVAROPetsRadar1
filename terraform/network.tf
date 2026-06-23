resource "azurerm_virtual_network" "alvaro_pets_radar_vnet" {
  name                = "612-vnet-alvaro-pets-radar-${var.ENVIRONMENT}"
  location            = var.LOCATION
  resource_group_name = azurerm_resource_group.alvaro_pets_radar_rg.name
  address_space       = ["10.0.0.0/16"]
}

resource "azurerm_subnet" "alvaro_pets_radar_subnet" {
  name                 = "612-subnet-alvaro-pets-radar-${var.ENVIRONMENT}"
  resource_group_name  = azurerm_resource_group.alvaro_pets_radar_rg.name
  virtual_network_name = azurerm_virtual_network.alvaro_pets_radar_vnet.name
  address_prefixes     = ["10.0.2.0/24"]
}

resource "azurerm_public_ip" "alvaro_pets_radar_ip" {
  name                = "612-alvaro-pets-radar-api-ip-${var.ENVIRONMENT}"
  resource_group_name = azurerm_resource_group.alvaro_pets_radar_rg.name
  location            = var.LOCATION
  allocation_method   = "Static"
}

resource "azurerm_network_interface" "alvaro_pets_radar_nic" {
  name                = "612-nic-alvaro-pets-radar-${var.ENVIRONMENT}"
  location            = var.LOCATION
  resource_group_name = azurerm_resource_group.alvaro_pets_radar_rg.name

  ip_configuration {
    name                          = "internal"
    subnet_id                     = azurerm_subnet.alvaro_pets_radar_subnet.id
    private_ip_address_allocation = "Dynamic"
    public_ip_address_id          = azurerm_public_ip.alvaro_pets_radar_ip.id
  }
}

resource "azurerm_network_security_group" "alvaro_pets_radar_sg" {
  name                = "612-sg-alvaro-pets-radar-${var.ENVIRONMENT}"
  location            = var.LOCATION
  resource_group_name = azurerm_resource_group.alvaro_pets_radar_rg.name

  security_rule {
    name                       = "ssh-allow"
    priority                   = 101
    direction                  = "Inbound"
    access                     = "Allow"
    protocol                   = "Tcp"
    source_port_range          = "*"
    destination_port_range     = "22"
    destination_address_prefix = "*"
    source_address_prefix      = "*"
  }
  security_rule {
    name                       = "http-allow"
    priority                   = 102
    direction                  = "Inbound"
    access                     = "Allow"
    protocol                   = "Tcp"
    source_port_range          = "*"
    destination_port_range     = "80"
    destination_address_prefix = "*"
    source_address_prefix      = "*"
  }
  security_rule {
    name                       = "https-allow"
    priority                   = 103
    direction                  = "Inbound"
    access                     = "Allow"
    protocol                   = "Tcp"
    source_port_range          = "*"
    destination_port_range     = "443"
    destination_address_prefix = "*"
    source_address_prefix      = "*"
  }
  security_rule {
    name                       = "api-allow"
    priority                   = 104
    direction                  = "Inbound"
    access                     = "Allow"
    protocol                   = "Tcp"
    source_port_range          = "*"
    destination_port_range     = "3000"
    destination_address_prefix = "*"
    source_address_prefix      = "*"
  }
  security_rule {
    name                       = "vpn-allow"
    priority                   = 105
    direction                  = "Outbound"
    access                     = "Allow"
    protocol                   = "Udp"
    source_port_range          = "*"
    destination_port_range     = "51820"
    destination_address_prefix = "*"
    source_address_prefix      = "*"
  }
}

resource "azurerm_subnet_network_security_group_association" "alvaro_pets_radar_sg_assoc" {
  subnet_id                 = azurerm_subnet.alvaro_pets_radar_subnet.id
  network_security_group_id = azurerm_network_security_group.alvaro_pets_radar_sg.id
}

variable "image_name" {
  description = "Docker image for DevOpsX"
  type        = string
  default     = "devopsx:latest"
}

variable "external_port" {
  description = "External port for DevOpsX"
  type        = number
  default     = 8092
}

output "container_name" {
  description = "Terraform managed container name"
  value       = docker_container.devopsx.name
}

output "container_id" {
  description = "Terraform managed container ID"
  value       = docker_container.devopsx.id
}

output "application_url" {
  description = "DevOpsX application URL"
  value       = "http://localhost:${var.external_port}"
}

terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

provider "docker" {
  host = "unix:///var/run/docker.sock"
}

resource "docker_image" "devopsx" {
  name         = var.image_name
  keep_locally = true
}

resource "docker_container" "devopsx" {
  name  = "devopsx-terraform"
  image = docker_image.devopsx.image_id

  ports {
    internal = 80
    external = var.external_port
  }

  restart = "unless-stopped"
}

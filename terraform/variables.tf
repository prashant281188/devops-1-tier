variable "region" {
  type        = string
  default     = "us-east-1"
  description = "AWS region where resources will be deployed."
}

variable "vpc_cidr_block" {
  type        = string
  default     = "10.20.0.0/16"
  description = "IPv4 CIDR range assigned to the VPC."
}

variable "subnet_cidr_block" {
  type        = string
  default     = "10.20.1.0/24"
  description = "IPv4 CIDR range assigned to the public subnet."
}

variable "availability_zone" {
  type        = string
  default     = "us-east-1a"
  description = "Availability Zone for the public subnet."
}

variable "project_tag" {
  type        = string
  default     = "devops-lab"
  description = "Project identifier used for resource tagging."
}
